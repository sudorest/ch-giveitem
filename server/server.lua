local function isPlayerOnline(targetId)
    local players = GetPlayers()
    for _, id in ipairs(players) do
        if tonumber(id) == tonumber(targetId) then
            return true
        end
    end
    return false
end

RegisterNetEvent('tom_admin_items:getItemsAndPlayers', function()
    local src = source

    if not IsPlayerAceAllowed(src, 'command.adminitems') then
        TriggerClientEvent('tom_admin_items:itemsAndPlayersResult', src, nil)
        return
    end

    local rawItems = exports.ox_inventory:Items()
    local items = {}
    for name, data in pairs(rawItems) do
        items[#items + 1] = { name = name, label = data.label or name }
    end

    table.sort(items, function(a, b) return a.label < b.label end)

    local rawPlayers = GetPlayers()
    local players = {}
    for _, id in ipairs(rawPlayers) do
        local numId = tonumber(id)
        players[#players + 1] = { id = numId, name = GetPlayerName(id) or tostring(numId) }
    end

    TriggerClientEvent('tom_admin_items:itemsAndPlayersResult', src, { items = items, players = players })
end)

RegisterNetEvent('tom_admin_items:giveItem', function(data)
    local src = source

    if not IsPlayerAceAllowed(src, 'command.adminitems') then
        TriggerClientEvent('tom_admin_items:giveItemResult', src, {
            success = false,
            message = 'Access denied.'
        })
        return
    end

    local targetId = tonumber(data.targetId)
    local item = tostring(data.item or '')
    local count = tonumber(data.count)

    if not targetId or not isPlayerOnline(targetId) then
        TriggerClientEvent('tom_admin_items:giveItemResult', src, {
            success = false,
            message = 'Target player is not online.'
        })
        return
    end

    local items = exports.ox_inventory:Items()
    if not items[item] then
        TriggerClientEvent('tom_admin_items:giveItemResult', src, {
            success = false,
            message = ('Item "%s" does not exist.'):format(item)
        })
        return
    end

    if not count or count < 1 or count > 1000 then
        TriggerClientEvent('tom_admin_items:giveItemResult', src, {
            success = false,
            message = 'Count must be between 1 and 1000.'
        })
        return
    end

    local success = exports.ox_inventory:AddItem(targetId, item, count)

    if success then
        local targetName = GetPlayerName(targetId) or tostring(targetId)
        local itemLabel = items[item].label or item
        TriggerClientEvent('tom_admin_items:giveItemResult', src, {
            success = true,
            message = ('Given %dx %s to %s.'):format(count, itemLabel, targetName)
        })
    else
        TriggerClientEvent('tom_admin_items:giveItemResult', src, {
            success = false,
            message = 'Failed to give item (inventory full or locked).'
        })
    end
end)
