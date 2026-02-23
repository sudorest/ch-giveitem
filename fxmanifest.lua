fx_version "cerulean"
lua54 "yes"
game "gta5"

author "Chloe Scripts"
description "Chloe Scripts Give Item Menu"
version "1.0.0"

files {
    "modules/*.lua",
    "web/build/index.html",
    "web/build/**/*",
}

shared_scripts {
    "@ox_lib/init.lua",
}

client_scripts {
    "client/client.lua",
}

server_scripts {
    "server/server.lua",
}
