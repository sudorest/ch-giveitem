local utils = require 'modules.utils'

RegisterCommand('adminitems', function()
    utils.ShowNUI('UPDATE_VISIBILITY', true)
    TriggerServerEvent('tom_admin_items:getItemsAndPlayers')
end, true)

RegisterNetEvent('tom_admin_items:itemsAndPlayersResult', function(data)
    if not data then return end
    utils.SendReactMessage('setItemsAndPlayers', data)
end)

RegisterNuiCallback('giveItem', function(data, cb)
    TriggerServerEvent('tom_admin_items:giveItem', data)
    cb(true)
end)

RegisterNetEvent('tom_admin_items:giveItemResult', function(result)
    utils.SendReactMessage('giveItemResult', result)
end)

RegisterNuiCallback('hideApp', function(_, cb)
    utils.ShowNUI('UPDATE_VISIBILITY', false)
    cb(true)
end)
