# Makefile for Simple Saturation GNOME Shell Extension

UUID = saturation-simple@example.com
INSTALL_DIR = $(HOME)/.local/share/gnome-shell/extensions/$(UUID)
BUILD_DIR = build
SCHEMA_DIR = schemas

# Files to include in the extension
FILES = extension.js \
        prefs.js \
        metadata.json \
        README.md

SCHEMA_FILES = $(SCHEMA_DIR)/org.gnome.shell.extensions.saturation-simple.gschema.xml

.PHONY: all build install uninstall clean enable disable prefs reload pack test-prefs

all: build

# Compile schemas
build:
	@echo "Compiling schemas..."
	glib-compile-schemas $(SCHEMA_DIR)/
	@echo "Build complete!"

# Install extension to user directory
install: build
	@echo "Installing extension to $(INSTALL_DIR)..."
	mkdir -p $(INSTALL_DIR)
	mkdir -p $(INSTALL_DIR)/schemas
	cp $(FILES) $(INSTALL_DIR)/
	cp $(SCHEMA_FILES) $(INSTALL_DIR)/schemas/
	cp $(SCHEMA_DIR)/gschemas.compiled $(INSTALL_DIR)/schemas/
	@echo "Installation complete!"
	@echo "Please restart GNOME Shell:"
	@echo "  - Wayland: Log out and log back in"
	@echo "  - X11: Press Alt+F2, type 'r', press Enter"
	@echo "Then run: make enable"

# Uninstall extension
uninstall:
	@echo "Uninstalling extension..."
	rm -rf $(INSTALL_DIR)
	@echo "Uninstall complete!"

# Enable extension
enable:
	@echo "Enabling extension..."
	gnome-extensions enable $(UUID)
	@echo "Extension enabled!"

# Disable extension
disable:
	@echo "Disabling extension..."
	gnome-extensions disable $(UUID)
	@echo "Extension disabled!"

# Open preferences
prefs:
	@echo "Opening preferences..."
	gnome-extensions prefs $(UUID)

# Reload extension (disable then enable)
reload: disable enable
	@echo "Extension reloaded!"

# Test preferences (build, install, and open prefs)
test-prefs: build install prefs
	@echo "Preferences window opened for testing!"

# Create distribution package
pack: build
	@echo "Creating distribution package..."
	mkdir -p $(BUILD_DIR)
	zip -r $(BUILD_DIR)/$(UUID).shell-extension.zip \
		$(FILES) \
		$(SCHEMA_DIR)/*.xml \
		$(SCHEMA_DIR)/gschemas.compiled
	@echo "Package created: $(BUILD_DIR)/$(UUID).shell-extension.zip"

# Clean build artifacts
clean:
	@echo "Cleaning build artifacts..."
	rm -f $(SCHEMA_DIR)/gschemas.compiled
	rm -rf $(BUILD_DIR)
	@echo "Clean complete!"

# Show help
help:
	@echo "Simple Saturation Extension - Makefile targets:"
	@echo ""
	@echo "  make build      - Compile schemas"
	@echo "  make install    - Install extension to ~/.local/share/gnome-shell/extensions/"
	@echo "  make uninstall  - Remove installed extension"
	@echo "  make enable     - Enable the extension"
	@echo "  make disable    - Disable the extension"
	@echo "  make prefs      - Open preferences window"
	@echo "  make reload     - Reload extension (disable + enable)"
	@echo "  make test-prefs - Build, install, and open preferences for testing"
	@echo "  make pack       - Create distribution zip package"
	@echo "  make clean      - Remove build artifacts"
	@echo "  make help       - Show this help message"
	@echo ""
	@echo "Quick start:"
	@echo "  make install && make enable"
