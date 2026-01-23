'use strict';

import Clutter from 'gi://Clutter';
import Meta from 'gi://Meta';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const EFFECT_DESAT = 'saturation-simple-effect';
const EFFECT_BC = 'saturation-simple-bc';

export default class SaturationSimpleExtension extends Extension {
    _settings = null;
    _effect = null;
    _bcEffect = null;
    _settingsChangedId = 0;
    _contrastChangedId = 0;
    _brightnessChangedId = 0;
    _multiMonitorChangedId = 0;
    _builtInMonitorChangedId = 0;
    _monitorsChangedId = 0;

    enable() {
        this._settings = this.getSettings();

        // Ensure effect applies over fullscreen windows
        if (Meta.disable_unredirect_for_display) {
            Meta.disable_unredirect_for_display(global.display);
        } else {
            global.compositor.disable_unredirect();
        }

        // Listen to settings changes
        this._settingsChangedId = this._settings.connect('changed::saturation-factor', () => {
            this._updateEffect();
        });

        this._contrastChangedId = this._settings.connect('changed::contrast-factor', () => {
            this._updateEffect();
        });

        this._brightnessChangedId = this._settings.connect('changed::brightness-factor', () => {
            this._updateEffect();
        });

        this._multiMonitorChangedId = this._settings.connect('changed::apply-to-multi-monitor', () => {
            this._updateEffect();
        });

        this._builtInMonitorChangedId = this._settings.connect('changed::built-in-monitor-only', () => {
            this._updateEffect();
        });

        // Listen to monitor changes (connect/disconnect)
        this._monitorsChangedId = Main.layoutManager.connect('monitors-changed', () => {
            console.log('[Saturation Simple] Monitors changed, updating effects...');
            this._updateEffect();
        });

        // Apply initial effect
        this._updateEffect();
    }

    _updateEffect() {
        // Remove existing effects
        this._removeEffect();

        // Check monitor count
        const monitorCount = Main.layoutManager.monitors.length;
        const applyToMultiMonitor = this._settings.get_boolean('apply-to-multi-monitor');

        // If multi-monitor setting is disabled and more than one monitor is connected, don't apply effects
        if (!applyToMultiMonitor && monitorCount > 1) {
            return;
        }

        // Check if we should only apply to built-in monitor
        const builtInMonitorOnly = this._settings.get_boolean('built-in-monitor-only');
        if (builtInMonitorOnly) {
            let hasBuiltInMonitor = false;
            
            console.log('[Saturation Simple] Checking for built-in monitor...');
            
            try {
                // Try to get monitor manager from global.backend
                const backend = global.backend;
                if (backend) {
                    const monitorManager = backend.get_monitor_manager();
                    const logicalMonitors = monitorManager.get_logical_monitors();
                    
                    console.log('[Saturation Simple] Logical monitors count:', logicalMonitors.length);
                    
                    for (let i = 0; i < logicalMonitors.length; i++) {
                        const logicalMonitor = logicalMonitors[i];
                        
                        // Get the connector name to identify built-in monitors
                        // Built-in monitors typically have connectors like eDP-1, LVDS-1, DSI-1
                        const monitors = logicalMonitor.get_monitors();
                        for (let monitor of monitors) {
                            const connector = monitor.get_connector();
                            const isBuiltIn = connector && (
                                connector.startsWith('eDP') || 
                                connector.startsWith('LVDS') || 
                                connector.startsWith('DSI')
                            );
                            
                            console.log(`[Saturation Simple] Monitor connector: ${connector}, is built-in: ${isBuiltIn}`);
                            
                            if (isBuiltIn) {
                                hasBuiltInMonitor = true;
                            }
                        }
                    }
                } else {
                    console.log('[Saturation Simple] Backend not available, checking primary monitor');
                    // Fallback: assume primary monitor is built-in if only one monitor exists
                    const monitors = Main.layoutManager.monitors;
                    if (monitors.length === 1) {
                        hasBuiltInMonitor = true;
                        console.log('[Saturation Simple] Single monitor detected, assuming built-in');
                    }
                }
            } catch (e) {
                console.error('[Saturation Simple] Error detecting monitors:', e);
                console.error('[Saturation Simple] Stack:', e.stack);
                // Fallback: assume built-in monitor exists if only one monitor
                const monitors = Main.layoutManager.monitors;
                if (monitors.length === 1) {
                    hasBuiltInMonitor = true;
                    console.log('[Saturation Simple] Fallback: Single monitor detected, assuming built-in');
                }
            }
            
            console.log('[Saturation Simple] Has built-in monitor:', hasBuiltInMonitor);
            
            // If built-in monitor only is enabled and no built-in monitor is found, don't apply effects
            if (!hasBuiltInMonitor) {
                console.log('[Saturation Simple] No built-in monitor found, skipping effects');
                return;
            }
        }

        const uiGroup = Main.uiGroup;

        // Get saturation factor from settings (0.0 to 1.0)
        const saturationFactor = this._settings.get_double('saturation-factor');

        // Clutter.DesaturateEffect uses inverted logic:
        // factor 0.0 = normal colors, factor 1.0 = fully desaturated
        // We want: 0.0 = grayscale, 1.0 = normal
        // So we invert: clutterFactor = 1.0 - saturationFactor
        const clutterFactor = Math.max(0.0, Math.min(1.0, 1.0 - saturationFactor));

        // Create and apply desaturation effect
        this._effect = new Clutter.DesaturateEffect({ factor: clutterFactor });
        uiGroup.add_effect_with_name(EFFECT_DESAT, this._effect);

        // Get brightness and contrast factors from settings
        const brightnessFactor = this._settings.get_double('brightness-factor');
        const contrastFactor = this._settings.get_double('contrast-factor');

        // Apply brightness/contrast effect if either is not at default (0.0)
        if (Math.abs(brightnessFactor) > 0.001 || Math.abs(contrastFactor) > 0.001) {
            this._bcEffect = new Clutter.BrightnessContrastEffect();
            this._bcEffect.set_brightness(brightnessFactor);
            this._bcEffect.set_contrast(contrastFactor);
            uiGroup.add_effect_with_name(EFFECT_BC, this._bcEffect);
        }
    }

    _removeEffect() {
        const uiGroup = Main.uiGroup;
        
        if (this._effect) {
            uiGroup.remove_effect_by_name(EFFECT_DESAT);
            this._effect = null;
        }
        
        if (this._bcEffect) {
            uiGroup.remove_effect_by_name(EFFECT_BC);
            this._bcEffect = null;
        }
    }

    disable() {
        // Disconnect settings listeners
        if (this._settingsChangedId) {
            this._settings.disconnect(this._settingsChangedId);
            this._settingsChangedId = 0;
        }

        if (this._contrastChangedId) {
            this._settings.disconnect(this._contrastChangedId);
            this._contrastChangedId = 0;
        }

        if (this._brightnessChangedId) {
            this._settings.disconnect(this._brightnessChangedId);
            this._brightnessChangedId = 0;
        }

        if (this._multiMonitorChangedId) {
            this._settings.disconnect(this._multiMonitorChangedId);
            this._multiMonitorChangedId = 0;
        }

        if (this._builtInMonitorChangedId) {
            this._settings.disconnect(this._builtInMonitorChangedId);
            this._builtInMonitorChangedId = 0;
        }

        // Disconnect monitor change listener
        if (this._monitorsChangedId) {
            Main.layoutManager.disconnect(this._monitorsChangedId);
            this._monitorsChangedId = 0;
        }

        // Remove effects
        this._removeEffect();

        // Restore unredirect
        if (Meta.enable_unredirect_for_display) {
            Meta.enable_unredirect_for_display(global.display);
        } else {
            global.compositor.enable_unredirect();
        }

        this._settings = null;
    }
}
