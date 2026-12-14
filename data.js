var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrance",
      "name": "Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": -2.918434011759114,
        "pitch": -0.2459496187147252,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": 2.782304910982603,
          "pitch": -0.1694411261117743,
          "rotation": 0,
          "target": "1-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-corridor",
      "name": "Corridor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": -0.6390590184225466,
        "pitch": 0.18647234535840695,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": 2.510597480485039,
          "pitch": 0.010466853793451136,
          "rotation": 5.497787143782138,
          "target": "0-entrance"
        },
        {
          "yaw": 0.11435705586735168,
          "pitch": 0.08119913267328016,
          "rotation": 1.5707963267948966,
          "target": "5-room-b"
        },
        {
          "yaw": 0.02140382665291085,
          "pitch": 0.023771617204356943,
          "rotation": 4.71238898038469,
          "target": "4-room-a"
        },
        {
          "yaw": -1.2256898373315934,
          "pitch": 0.008878001038731043,
          "rotation": 1.5707963267948966,
          "target": "2-main-lounge"
        },
        {
          "yaw": -1.212744808476657,
          "pitch": -0.12874723694107715,
          "rotation": 0.7853981633974483,
          "target": "6-dining-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-main-lounge",
      "name": "Main Lounge",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": 1.0478640026768389,
        "pitch": 0.20001063501757166,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": -1.552031769880644,
          "pitch": 0.053309463997987194,
          "rotation": 5.497787143782138,
          "target": "1-corridor"
        },
        {
          "yaw": -3.091913739727831,
          "pitch": 0.04847967386692886,
          "rotation": 1.5707963267948966,
          "target": "1-corridor"
        },
        {
          "yaw": 0.9601446965960214,
          "pitch": 0.0142833299932974,
          "rotation": 0,
          "target": "3-sun-lounge"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-sun-lounge",
      "name": "Sun Lounge",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": 1.8533656872733086,
        "pitch": 0.041995817401467406,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": 2.5952448257249134,
          "pitch": 0.08996940197816272,
          "rotation": 0,
          "target": "7-garden"
        },
        {
          "yaw": -0.4704652495107151,
          "pitch": 0.06578677517118514,
          "rotation": 0,
          "target": "2-main-lounge"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-room-a",
      "name": "Room A",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": 3.103352813745035,
        "pitch": 0.17538393614377057,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": -2.84700604408202,
          "pitch": 0.07164443318587388,
          "rotation": 0.7853981633974483,
          "target": "1-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-room-b",
      "name": "Room B",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": -2.534376152531955,
        "pitch": -0.06129360290329444,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": -2.984815280142424,
          "pitch": 0.054240515082007335,
          "rotation": 0,
          "target": "1-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-dining-room",
      "name": "Dining room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": 2.8965214212066375,
        "pitch": 0.054337853231896105,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": 2.9076120675765296,
          "pitch": 0.007739006107621904,
          "rotation": 0,
          "target": "1-corridor"
        },
        {
          "yaw": 0.5336490362867572,
          "pitch": 0.08698554405972736,
          "rotation": 0,
          "target": "7-garden"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-garden",
      "name": "Garden",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2000,
      "initialViewParameters": {
        "yaw": -2.5446314976578694,
        "pitch": -0.08034659316346193,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": -2.6508356219987768,
          "pitch": 0.20772428365874163,
          "rotation": 0,
          "target": "3-sun-lounge"
        },
        {
          "yaw": -2.0837238156410667,
          "pitch": 0.1564021638397115,
          "rotation": 0,
          "target": "6-dining-room"
        },
        {
          "yaw": 2.6913818273183434,
          "pitch": 0.13232007933381418,
          "rotation": 0.7853981633974483,
          "target": "0-entrance"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
