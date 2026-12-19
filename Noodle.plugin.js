const { log, LogLevel } = require("@peacockproject/core/loggingInterop")


    module.exports = function NoodlePlugin(controller) {
	controller.hooks.onUserLogin.tap("Chongqing Noddle Massacre", async (version, userId) => {
		if (!controller.smf.modEnabledForUser(userId, `KevinRudd.SeafoodMassacre@1.1.8`)) {
			log(LogLevel.ERROR, "[Chongqing Noodle Massacre] Mod currently not deployed, please deploy it in SMF.")
			return
		}
    })

    controller.configManager.configs.Entrances["assembly:/_pro/scenes/missions/wet/scene_noodle.entity"] = [
        "d497ce5a-011e-4b40-9d69-341cc8141120",
        "f3944deb-0747-4d67-b26a-99af5f979705",
        "c235f578-f55b-4c9d-b568-db6cad909c8c",
        "7371c3ea-cfb9-46b8-a699-93ab1cdd07af",
        "3fd57506-80d6-4a63-88ed-206b15686758",
        "75827342-5601-4656-ac00-55aff44b48f4",
        "4752ebbb-02c0-48b0-8e05-3ec2a920dedd",
        "f9c65d0b-e5ce-454e-8f20-08a8083a9b9d"
    ]
	controller.configManager.configs.AgencyPickups["assembly:/_pro/scenes/missions/wet/scene_noodle.entity"] = [
        "2bc67e36-180c-41b6-bdf4-01b91d53cf29",
            "f0cd0184-8d7c-4b5f-8c5e-94177f8bd9ff",
            "e1658358-1b89-4dc2-bb42-3f046faf5813"
    ]
    controller.configManager.configs.Entrances["assembly:/_pro/scenes/missions/wet/scene_noodle_day.entity"] = [
        "d497ce5a-011e-4b40-9d69-341cc8141120",
        "f3944deb-0747-4d67-b26a-99af5f979705",
        "c235f578-f55b-4c9d-b568-db6cad909c8c",
        "7371c3ea-cfb9-46b8-a699-93ab1cdd07af",
        "3fd57506-80d6-4a63-88ed-206b15686758",
        "75827342-5601-4656-ac00-55aff44b48f4",
        "4752ebbb-02c0-48b0-8e05-3ec2a920dedd",
        "f9c65d0b-e5ce-454e-8f20-08a8083a9b9d"
    ]
	controller.configManager.configs.AgencyPickups["assembly:/_pro/scenes/missions/wet/scene_noodle_day.entity"] = [
        "2bc67e36-180c-41b6-bdf4-01b91d53cf29",
            "f0cd0184-8d7c-4b5f-8c5e-94177f8bd9ff",
            "e1658358-1b89-4dc2-bb42-3f046faf5813"
    ]

        controller.configManager.configs.LocationsData["children"][
				"LOCATION_WET_NOODLE"
			] = {
				Id: "LOCATION_WET_NOODLE",
				"Guid": "ea59fe4e-9aed-4667-b59f-695c7e33bf30",
		"Type": "location",
		"Subtype": "sublocation",
		"RMTPrice": -1,
		"GamePrice": -1,
		"IsPurchasable": false,
		"IsPublished": true,
		"IsDroppable": false,
		"Capabilities": [],
		"Qualities": {},
		"Properties": {
			"ParentLocation": "LOCATION_PARENT_WET",
			"Icon": "images/locations/LOCATION_WET/wet_tile.jpg",
            "Background": "images/noodle/background_noodle.jpg",
            "LockedIcon": "images/locations/LOCATION_WET/wet_tile_unreleased.jpg",
            "DlcImage": "images/livetile/dlc/Tile_Location_wet.jpg",
            "DlcName": "GAME_STORE_METADATA_S3_DLC_LOCATION_WET_TITLE",
            "IsLocked": false,
            "UpcomingContent": false,
            "UpcomingKey": "UI_MENU_LIVETILE_CONTENT_UPCOMING_HEADLINE",
            "Order": 2,
            "LimitedLoadout": false,
            "ProgressionKey": "LOCATION_WET",
            "Season": 3,
			"CreateContractId": "964fd95c-789c-412c-bff5-17d276a92831",
			"HideProgression": false,
			"RequiredResources": [
				"[assembly:/_pro/scenes/missions/wet/scene_noodle.entity].entitytemplate"
			],
			"Entitlements": [
				"LOCATION_WET"
			]
		},
		"DisplayNameLocKey": "UI_CONTRACT_NOODLE_NIGHT"
	}

    log(LogLevel.INFO, "[Chongqing Noodle Massacre] Missions available in Chongqing destination menu")
}
