'use strict';

import Gtk from 'gi://Gtk';
import Adw from 'gi://Adw';

import {ExtensionPreferences, gettext as _} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class SaturationSimplePreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        // Set window size to fit content
        window.set_default_size(700, 400);

        // Create preferences page
        const page = new Adw.PreferencesPage({
            title: _('General'),
            icon_name: 'preferences-system-symbolic',
        });
        window.add(page);

        // Main settings group
        const settingsGroup = new Adw.PreferencesGroup({
            title: _('Display Adjustments'),
        });
        page.add(settingsGroup);

        // Create adjustment for saturation (0.0 to 1.0)
        const saturationAdjustment = new Gtk.Adjustment({
            lower: 0.0,
            upper: 1.0,
            step_increment: 0.01,
            page_increment: 0.1,
            value: settings.get_double('saturation-factor'),
        });

        // Create horizontal scale
        const saturationScale = new Gtk.Scale({
            orientation: Gtk.Orientation.HORIZONTAL,
            adjustment: saturationAdjustment,
            digits: 2,
            hexpand: false,
            draw_value: true,
            width_request: 400,
            margin_end: 30,
        });

        // Add marks for reference points
        saturationScale.add_mark(0.0, Gtk.PositionType.BOTTOM, _('Grayscale'));
        saturationScale.add_mark(1.0, Gtk.PositionType.BOTTOM, _('Normal'));

        // Create row for scale
        const scaleRow = new Adw.ActionRow({
            title: _('Saturation'),
        });
        scaleRow.add_suffix(saturationScale);
        settingsGroup.add(scaleRow);

        // Bind adjustment to settings
        saturationAdjustment.connect('value-changed', () => {
            settings.set_double('saturation-factor', saturationAdjustment.get_value());
        });

        // Update adjustment when settings change externally
        settings.connect('changed::saturation-factor', () => {
            saturationAdjustment.set_value(settings.get_double('saturation-factor'));
        });

        // Create adjustment for contrast (-0.25 to 0.25)
        const contrastAdjustment = new Gtk.Adjustment({
            lower: -0.25,
            upper: 0.25,
            step_increment: 0.01,
            page_increment: 0.05,
            value: settings.get_double('contrast-factor'),
        });

        // Create horizontal scale for contrast
        const contrastScale = new Gtk.Scale({
            orientation: Gtk.Orientation.HORIZONTAL,
            adjustment: contrastAdjustment,
            digits: 2,
            hexpand: false,
            draw_value: true,
            width_request: 400,
            margin_end: 30,
        });

        // Add marks for reference points
        contrastScale.add_mark(-0.25, Gtk.PositionType.BOTTOM, _('Low'));
        contrastScale.add_mark(0.0, Gtk.PositionType.BOTTOM, _('Normal'));
        contrastScale.add_mark(0.25, Gtk.PositionType.BOTTOM, _('High'));

        // Create row for contrast scale
        const contrastScaleRow = new Adw.ActionRow({
            title: _('Contrast'),
        });
        contrastScaleRow.add_suffix(contrastScale);
        settingsGroup.add(contrastScaleRow);

        // Bind contrast adjustment to settings
        contrastAdjustment.connect('value-changed', () => {
            settings.set_double('contrast-factor', contrastAdjustment.get_value());
        });

        // Update contrast adjustment when settings change externally
        settings.connect('changed::contrast-factor', () => {
            contrastAdjustment.set_value(settings.get_double('contrast-factor'));
        });

        // Create adjustment for brightness (-0.25 to 0.25)
        const brightnessAdjustment = new Gtk.Adjustment({
            lower: -0.25,
            upper: 0.25,
            step_increment: 0.01,
            page_increment: 0.05,
            value: settings.get_double('brightness-factor'),
        });

        // Create horizontal scale for brightness
        const brightnessScale = new Gtk.Scale({
            orientation: Gtk.Orientation.HORIZONTAL,
            adjustment: brightnessAdjustment,
            digits: 2,
            hexpand: false,
            draw_value: true,
            width_request: 400,
            margin_end: 30,
        });

        // Add marks for reference points
        brightnessScale.add_mark(-0.25, Gtk.PositionType.BOTTOM, _('Darker'));
        brightnessScale.add_mark(0.0, Gtk.PositionType.BOTTOM, _('Normal'));
        brightnessScale.add_mark(0.25, Gtk.PositionType.BOTTOM, _('Brighter'));

        // Create row for brightness scale
        const brightnessScaleRow = new Adw.ActionRow({
            title: _('Brightness'),
        });
        brightnessScaleRow.add_suffix(brightnessScale);
        settingsGroup.add(brightnessScaleRow);

        // Bind brightness adjustment to settings
        brightnessAdjustment.connect('value-changed', () => {
            settings.set_double('brightness-factor', brightnessAdjustment.get_value());
        });

        // Update brightness adjustment when settings change externally
        settings.connect('changed::brightness-factor', () => {
            brightnessAdjustment.set_value(settings.get_double('brightness-factor'));
        });

        // Multi-monitor configuration group
        const multiMonitorGroup = new Adw.PreferencesGroup({
            title: _('Multi-Monitor Configuration'),
        });
        page.add(multiMonitorGroup);

        // Create switch row for multi-monitor setting
        const multiMonitorRow = new Adw.ActionRow({
            title: _('Apply to Multi-Monitor Setup'),
            subtitle: _('When disabled, settings only apply with a single monitor connected'),
        });
        
        const multiMonitorSwitch = new Gtk.Switch({
            active: settings.get_boolean('apply-to-multi-monitor'),
            valign: Gtk.Align.CENTER,
        });
        
        multiMonitorRow.add_suffix(multiMonitorSwitch);
        multiMonitorRow.activatable_widget = multiMonitorSwitch;
        multiMonitorGroup.add(multiMonitorRow);

        // Bind switch to settings
        multiMonitorSwitch.connect('notify::active', () => {
            settings.set_boolean('apply-to-multi-monitor', multiMonitorSwitch.get_active());
        });

        // Update switch when settings change externally
        settings.connect('changed::apply-to-multi-monitor', () => {
            multiMonitorSwitch.set_active(settings.get_boolean('apply-to-multi-monitor'));
        });

        // Create switch row for built-in monitor only setting
        const builtInMonitorRow = new Adw.ActionRow({
            title: _('Apply Only to Built-in Monitor'),
            subtitle: _('When enabled, settings only apply when the built-in monitor is active'),
        });
        
        const builtInMonitorSwitch = new Gtk.Switch({
            active: settings.get_boolean('built-in-monitor-only'),
            valign: Gtk.Align.CENTER,
        });
        
        builtInMonitorRow.add_suffix(builtInMonitorSwitch);
        builtInMonitorRow.activatable_widget = builtInMonitorSwitch;
        multiMonitorGroup.add(builtInMonitorRow);

        // Bind switch to settings
        builtInMonitorSwitch.connect('notify::active', () => {
            settings.set_boolean('built-in-monitor-only', builtInMonitorSwitch.get_active());
        });

        // Update switch when settings change externally
        settings.connect('changed::built-in-monitor-only', () => {
            builtInMonitorSwitch.set_active(settings.get_boolean('built-in-monitor-only'));
        });
    }
}

