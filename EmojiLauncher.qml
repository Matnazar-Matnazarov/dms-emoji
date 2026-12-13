import QtQuick
import Quickshell
import qs.Services
import "finder.js" as Search

// Emoji, letter and symbol search. No processes while typing; Enter copies through `dms cl copy`.
QtObject {
    id: root

    property var pluginService: null
    property string pluginId: "dmsEmoji"
    property string trigger: ":e"
    property int skinTone: 0
    property int keepRecent: 30
    property var recents: []

    signal itemsChanged

    Component.onCompleted: {
        if (!pluginService)
            return;
        trigger = pluginService.loadPluginData(pluginId, "trigger", ":e");
        skinTone = parseInt(pluginService.loadPluginData(pluginId, "skinTone", 0)) || 0;
        // 0 is a real choice (no recents), so only a missing or broken value falls back.
        const kept = parseInt(pluginService.loadPluginData(pluginId, "keepRecent", 30));
        keepRecent = isNaN(kept) ? 30 : kept;
        try {
            const saved = JSON.parse(pluginService.loadPluginData(pluginId, "recents", "[]"));
            if (Array.isArray(saved))
                recents = saved;
        } catch (e) {
            recents = [];
        }
    }

    function getItems(query) {
        return Search.search(query, recents, skinTone, 60).map(r => ({
                    name: r.name,
                    icon: "unicode:" + r.ch,
                    comment: r.group,
                    action: "copy:" + r.ch,
                    categories: ["Emoji"]
                }));
    }

    function executeItem(item) {
        if (!item || !item.action || item.action.indexOf("copy:") !== 0)
            return;
        const ch = item.action.slice(5);
        recents = [ch].concat(recents.filter(c => c !== ch)).slice(0, keepRecent);
        if (pluginService)
            pluginService.savePluginData(pluginId, "recents", JSON.stringify(recents));
        Quickshell.execDetached(["dms", "cl", "copy", ch]);
        if (typeof ToastService !== "undefined")
            ToastService.showInfo("Emoji", "Copied " + ch);
    }
}
