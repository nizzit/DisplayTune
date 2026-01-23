'use strict';

import Gtk from 'gi://Gtk';
import Adw from 'gi://Adw';

import {ExtensionPreferences, gettext as _} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class SaturationSimplePreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        // Set window size to fit content
        window.set_default_size(700, 700);

        // Create preferences page
        const page = new Adw.PreferencesPage({
            title: _('General'),
            icon_name: 'preferences-system-symbolic',
        });
        window.add(page);

        // Saturation group
        const satGroup = new Adw.PreferencesGroup({
            title: _('Saturation'),
        });
        page.add(satGroup);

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
            hexpand: true,
            draw_value: true,
            margin_start: 30,
            margin_end: 30,
        });

        // Add marks for reference points
        saturationScale.add_mark(0.0, Gtk.PositionType.BOTTOM, _('Grayscale'));
        saturationScale.add_mark(1.0, Gtk.PositionType.BOTTOM, _('Normal'));

        // Create row for scale
        const scaleRow = new Adw.PreferencesRow({
            title: _('Saturation Level'),
            child: saturationScale
        });
        satGroup.add(scaleRow);

        // Create spin row for precise input
        const spinRow = new Adw.SpinRow({
            title: _('Precise Value'),
            adjustment: saturationAdjustment,
            digits: 3,
        });
        satGroup.add(spinRow);

        // Bind adjustment to settings
        saturationAdjustment.connect('value-changed', () => {
            settings.set_double('saturation-factor', saturationAdjustment.get_value());
        });

        // Update adjustment when settings change externally
        settings.connect('changed::saturation-factor', () => {
            saturationAdjustment.set_value(settings.get_double('saturation-factor'));
        });

        // Contrast group
        const contrastGroup = new Adw.PreferencesGroup({
            title: _('Contrast'),
        });
        page.add(contrastGroup);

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
            hexpand: true,
            draw_value: true,
            margin_start: 30,
            margin_end: 30,
        });

        // Add marks for reference points
        contrastScale.add_mark(-0.25, Gtk.PositionType.BOTTOM, _('Low'));
        contrastScale.add_mark(0.0, Gtk.PositionType.BOTTOM, _('Normal'));
        contrastScale.add_mark(0.25, Gtk.PositionType.BOTTOM, _('High'));

        // Create row for contrast scale
        const contrastScaleRow = new Adw.PreferencesRow({
            title: _('Contrast Level'),
            child: contrastScale
        });
        contrastGroup.add(contrastScaleRow);

        // Create spin row for precise contrast input
        const contrastSpinRow = new Adw.SpinRow({
            title: _('Precise Value'),
            adjustment: contrastAdjustment,
            digits: 3,
        });
        contrastGroup.add(contrastSpinRow);

        // Bind contrast adjustment to settings
        contrastAdjustment.connect('value-changed', () => {
            settings.set_double('contrast-factor', contrastAdjustment.get_value());
        });

        // Update contrast adjustment when settings change externally
        settings.connect('changed::contrast-factor', () => {
            contrastAdjustment.set_value(settings.get_double('contrast-factor'));
        });

        // Brightness group
        const brightnessGroup = new Adw.PreferencesGroup({
            title: _('Brightness'),
        });
        page.add(brightnessGroup);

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
            hexpand: true,
            draw_value: true,
            margin_start: 30,
            margin_end: 30,
        });

        // Add marks for reference points
        brightnessScale.add_mark(-0.25, Gtk.PositionType.BOTTOM, _('Darker'));
        brightnessScale.add_mark(0.0, Gtk.PositionType.BOTTOM, _('Normal'));
        brightnessScale.add_mark(0.25, Gtk.PositionType.BOTTOM, _('Brighter'));

        // Create row for brightness scale
        const brightnessScaleRow = new Adw.PreferencesRow({
            title: _('Brightness Level'),
            child: brightnessScale
        });
        brightnessGroup.add(brightnessScaleRow);

        // Create spin row for precise brightness input
        const brightnessSpinRow = new Adw.SpinRow({
            title: _('Precise Value'),
            adjustment: brightnessAdjustment,
            digits: 3,
        });
        brightnessGroup.add(brightnessSpinRow);

        // Bind brightness adjustment to settings
        brightnessAdjustment.connect('value-changed', () => {
            settings.set_double('brightness-factor', brightnessAdjustment.get_value());
        });

        // Update brightness adjustment when settings change externally
        settings.connect('changed::brightness-factor', () => {
            brightnessAdjustment.set_value(settings.get_double('brightness-factor'));
        });
    }
}

