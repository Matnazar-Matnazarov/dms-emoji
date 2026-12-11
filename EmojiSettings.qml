import QtQuick
import qs.Common
import qs.Modules.Plugins
import qs.Widgets

PluginSettings {
    id: root
    pluginId: "dmsEmoji"

    StringSetting { settingKey: "trigger"; label: "Trigger"; description: "Type this, then what you are looking for"; defaultValue: ":e" }
    SelectionSetting {
        settingKey: "skinTone"
        label: "Skin tone"
        description: "Used for people and hand emoji that have tone variants"
        options: [
            { label: "Default", value: "0" },
            { label: "Light", value: "1" },
            { label: "Medium-light", value: "2" },
            { label: "Medium", value: "3" },
            { label: "Medium-dark", value: "4" },
            { label: "Dark", value: "5" }
        ]
        defaultValue: "0"
    }
    SliderSetting { settingKey: "keepRecent"; label: "Recent emoji kept"; minimum: 0; maximum: 100; defaultValue: 30 }
}
