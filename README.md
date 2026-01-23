# Simple Saturation

A GNOME Shell extension for adjusting screen saturation, contrast, and brightness with a simple slider interface.

## Features

- **Simple saturation control** - Single slider from grayscale (0.0) to normal (1.0)
- **Contrast adjustment** - Slider from low (-0.25) to high (0.25) contrast
- **Brightness adjustment** - Slider from darker (-0.25) to brighter (0.25)
- **Performant** - Uses built-in `Clutter.DesaturateEffect` and `Clutter.BrightnessContrastEffect`
- **Real-time updates** - Changes apply immediately as you adjust the sliders
- **Clean UI** - Minimal, focused interface with scale and spin controls
- **Lightweight** - No complex shader compilation or per-monitor logic

## Control Levels

### Saturation
| Value | Effect |
|-------|--------|
| 0.0 | Fully desaturated (grayscale/monochrome) |
| 1.0 | Normal saturation (default) |

### Contrast
| Value | Effect |
|-------|--------|
| -0.25 | Minimum contrast |
| 0.0 | Normal contrast (default) |
| 0.25 | Maximum contrast |

### Brightness
| Value | Effect |
|-------|--------|
| -0.25 | Darker |
| 0.0 | Normal brightness (default) |
| 0.25 | Brighter |

## Installation

### Using Makefile (Recommended)

```bash
cd /home/tobb/Documents/sat/saturation-simple

# Build and install
make install

# Enable the extension (after restarting GNOME Shell)
make enable

# Open preferences
make prefs
```

**Available Makefile targets:**
- `make build` - Compile schemas
- `make install` - Install extension to `~/.local/share/gnome-shell/extensions/`
- `make uninstall` - Remove installed extension
- `make enable` - Enable the extension
- `make disable` - Disable the extension
- `make prefs` - Open preferences window
- `make reload` - Reload extension (disable + enable)
- `make pack` - Create distribution zip package
- `make clean` - Remove build artifacts
- `make help` - Show help message

### Manual Installation

1. Clone or download this repository:
   ```bash
   cd /home/tobb/Documents/sat
   ```

2. Copy to GNOME extensions directory:
   ```bash
   mkdir -p ~/.local/share/gnome-shell/extensions
   cp -r saturation-simple ~/.local/share/gnome-shell/extensions/saturation-simple@example.com
   ```

3. Compile the schema:
   ```bash
   glib-compile-schemas ~/.local/share/gnome-shell/extensions/saturation-simple@example.com/schemas/
   ```

4. Restart GNOME Shell:
   - On Wayland: Log out and log back in
   - On X11: Press `Alt+F2`, type `r`, press Enter

5. Enable the extension:
   ```bash
   gnome-extensions enable saturation-simple@example.com
   ```

## Usage

### Opening Preferences

Via command line:
```bash
gnome-extensions prefs saturation-simple@example.com
```

Or via Extension Manager app: Click the gear icon next to Simple Saturation.

### Adjusting Saturation

1. Open the preferences window
2. Use the horizontal slider to adjust saturation level
3. Or use the spin row for precise numeric input
4. Changes apply immediately to your screen

## Requirements

- GNOME Shell 49 or later

## Development

### Reloading the extension

```bash
gnome-extensions disable saturation-simple@example.com && gnome-extensions enable saturation-simple@example.com
```

### Testing in nested GNOME Shell

```bash
dbus-run-session -- gnome-shell --devkit
```

Then enable the extension inside the nested shell.

## Technical Details

This extension combines:
- **UI from gnome-saturation-extension**: Clean Adwaita preferences with scale and spin controls
- **Effect from achroma**: Simple `Clutter.DesaturateEffect` for saturation control

The implementation uses `Clutter.DesaturateEffect` which is more performant and maintainable than custom GLSL shaders. The effect is applied to `Main.uiGroup` and updates in real-time as settings change.

## License

This extension combines code from:
- [achroma](https://github.com/ktauchathuranga/achroma) - Effect implementation
- [gnome-saturation-extension](https://github.com/zb3/gnome-saturation-extension) - UI design

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue.
