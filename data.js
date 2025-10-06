var APP_DATA = {
  "scenes": [
    {
      "id": "0-outdoor-rock-seating",
      "name": "outdoor rock seating",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 0,
          "target": "1-cage-and-material-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-cage-and-material-area",
      "name": "cage and material area",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.5932481361528659,
        "pitch": 0.014172115919699024,
        "fov": 1.3926760049349705
      },
      "linkHotspots": [
        {
          "yaw": -1.5932481361528659,
          "pitch": 0.014172115919699024,
          "rotation": 4.71238898038469,
          "target": "0-outdoor-rock-seating"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
