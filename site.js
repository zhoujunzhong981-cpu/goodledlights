'use strict';
(() => {
const $ = q => document.querySelector(q);
const all = q => [...document.querySelectorAll(q)];
const products = [
  {
    "id": "tent",
    "group": "growing",
    "name": [
      "室内智能种植帐篷",
      "Smart indoor grow tent"
    ],
    "short": [
      "系统分析作物图像，自动调节灯光光谱，并根据实时监测数据调节水肥供应和空调。",
      "The system adjusts the light spectrum using crop images. Sensor readings guide irrigation, nutrient dosing and air conditioning."
    ],
    "desc": [
      "4 个摄像头采集作物图像。系统分析图像后，自动调节 10 条植物灯的光谱，并根据实时监测数据控制灌溉、施肥和空调。",
      "Four cameras capture images of the crop. The system analyzes these images to adjust the spectrum of 10 light bars. It uses real-time sensor readings to control irrigation, nutrient dosing and air conditioning."
    ],
    "specs": [
      [
        [
          "种植孔",
          "Planting sites"
        ],
        [
          "每管 8 孔，共 32 孔",
          "8 per pipe, 32 in total"
        ]
      ],
      [
        [
          "帐篷标称尺寸",
          "Nominal tent size"
        ],
        [
          "1200 × 1200 × 2000 mm",
          "1200 × 1200 × 2000 mm"
        ]
      ],
      [
        [
          "种植架",
          "Growing rack"
        ],
        [
          "1230 × 630 × 1930 mm",
          "1230 × 630 × 1930 mm"
        ]
      ],
      [
        [
          "水肥管",
          "Grow pipes"
        ],
        [
          "4 条，单管长 1210 mm，直径 50 mm",
          "4 pipes, each 1210 mm long and 50 mm in diameter"
        ]
      ],
      [
        [
          "循环水泵",
          "Circulation pump"
        ],
        [
          "标配",
          "Included"
        ]
      ],
      [
        [
          "水肥盆",
          "Growing tray"
        ],
        [
          "600 × 1175 × 75 mm",
          "600 × 1175 × 75 mm"
        ]
      ],
      [
        [
          "水箱",
          "Reservoir"
        ],
        [
          "520 × 220 × 310 mm",
          "520 × 220 × 310 mm"
        ]
      ],
      [
        [
          "控制机箱",
          "Control enclosure"
        ],
        [
          "500 × 400 × 200 mm",
          "500 × 400 × 200 mm"
        ]
      ],
      [
        [
          "实时监测",
          "Monitoring kits"
        ],
        [
          "7 类监测设备，各 1 套",
          "7 kits, one per category"
        ]
      ],
      [
        [
          "营养液与环境",
          "Nutrients and climate"
        ],
        [
          "pH、电导率（EC）、温湿度、二氧化碳浓度",
          "pH, electrical conductivity (EC), temperature and humidity, CO₂ concentration"
        ]
      ],
      [
        [
          "光照与能耗",
          "Light and energy"
        ],
        [
          "照度、光合光子通量密度（PPFD）、用电量",
          "Illuminance, photosynthetic photon flux density (PPFD) and energy use"
        ]
      ]
    ],
    "ask": [
      "安装前请核对净空。帐篷标称边长为 1200 mm，种植架长 1230 mm，水肥管长 1210 mm。请先确认帐篷内部可用空间、种植架摆放方向及管路位置。",
      "Check clearance before installation. The tent is nominally 1200 mm wide, the rack is 1230 mm long and each pipe is 1210 mm long. Confirm the internal clearance, rack orientation and pipe routing."
    ],
    "images": [
      "smart-grow-tent"
    ],
    "page": 9
  },
  {
    "id": "t8",
    "name": [
      "30 W 三路 T8 植物灯",
      "30 W three-channel T8"
    ],
    "short": [
      "白光、红光和蓝光独立调节，适合育苗架和多层种植架。",
      "Adjust white, red and blue light separately on each growing rack."
    ],
    "desc": [
      "这款线性灯采用双排灯珠，适合安装在育苗架或多层种植架上。从育苗到开花，可按作物需求调整光色比例、亮度和每日光照时长。",
      "This linear fixture has two rows of LEDs for propagation benches and multi-tier racks. Adjust the light mix, brightness and daily lighting hours as plants grow from seedlings to flowering."
    ],
    "specs": [
      [
        [
          "型号",
          "Model"
        ],
        [
          "T8YT-DIM-RWB544",
          "T8YT-DIM-RWB544"
        ]
      ],
      [
        [
          "灯具长度",
          "Length"
        ],
        [
          "1.2 m",
          "1.2 m"
        ]
      ],
      [
        [
          "额定功率",
          "Rated power"
        ],
        [
          "30 W",
          "30 W"
        ]
      ],
      [
        [
          "防护等级",
          "Ingress protection"
        ],
        [
          "IP65",
          "IP65"
        ]
      ],
      [
        [
          "发光角度",
          "Beam angle"
        ],
        [
          "120°",
          "120°"
        ]
      ],
      [
        [
          "交流输入",
          "AC input"
        ],
        [
          "85–265 V AC，50–60 Hz",
          "85–265 V AC, 50–60 Hz"
        ]
      ],
      [
        [
          "灯珠与调光",
          "LED layout and dimming"
        ],
        [
          "双排灯珠，三路独立调光",
          "Two rows, three independently dimmable channels"
        ]
      ],
      [
        [
          "白光通道",
          "White channel"
        ],
        [
          "4000 K",
          "4000 K"
        ]
      ],
      [
        [
          "红光与蓝光",
          "Red and blue channels"
        ],
        [
          "红光 660 nm，蓝光 450 nm",
          "Red 660 nm, blue 450 nm"
        ]
      ],
      [
        [
          "光合光子通量（PPF）",
          "Photon output (PPF)"
        ],
        [
          "60 μmol/s",
          "60 μmol/s"
        ]
      ],
      [
        [
          "光合光子效率（PPE）",
          "Photon efficacy (PPE)"
        ],
        [
          "2.0 μmol/J",
          "2.0 μmol/J"
        ]
      ],
      [
        [
          "控制接口",
          "Control interfaces"
        ],
        [
          "Bluetooth Mesh、RS-485 Modbus RTU",
          "Bluetooth Mesh, RS-485 Modbus RTU"
        ]
      ]
    ],
    "ask": [
      "请提供作物种类、种植架长宽和灯具到植株顶部的距离，方便我们模拟布光效果。",
      "Please share your crop, shelf length and width, and the distance from the light to the crop canopy so we can model light coverage."
    ],
    "group": "lighting",
    "images": [
      "detail",
      "t8-demo",
      "linear",
      "canopy-ppfd"
    ],
    "page": 2
  },
  {
    "id": "t8-five",
    "group": "lighting",
    "name": [
      "36 W 五路 T8 植物灯",
      "36 W five-channel T8"
    ],
    "short": [
      "在白、红、蓝光之外，单独调节紫光和远红光。",
      "Control violet and far-red light as well as white, red and blue."
    ],
    "desc": [
      "五路光源均可在 0–100% 之间独立调节。用手机、电脑或 PLC 设置各生长阶段的光色比例、亮度和每日补光时长。",
      "Dim each of the five channels independently from 0 to 100%. Use a phone, computer or PLC to set the light mix, brightness and daily schedule for each growth stage."
    ],
    "specs": [
      [
        [
          "型号",
          "Model"
        ],
        [
          "T8Yo-DIM-RWB544",
          "T8Yo-DIM-RWB544"
        ]
      ],
      [
        [
          "额定功率",
          "Rated power"
        ],
        [
          "36 W",
          "36 W"
        ]
      ],
      [
        [
          "灯具长度",
          "Length"
        ],
        [
          "1.2 m",
          "1.2 m"
        ]
      ],
      [
        [
          "光源通道",
          "LED channels"
        ],
        [
          "白光 4000 K、红光 660 nm、蓝光 450 nm、紫光、远红光",
          "White 4000 K, red 660 nm, blue 450 nm, violet and far-red"
        ]
      ],
      [
        [
          "光合光子通量（PPF）",
          "Photon output (PPF)"
        ],
        [
          "72 μmol/s",
          "72 μmol/s"
        ]
      ],
      [
        [
          "光合光子效率（PPE）",
          "Photon efficacy (PPE)"
        ],
        [
          "2.0 μmol/J",
          "2.0 μmol/J"
        ]
      ],
      [
        [
          "发光角度",
          "Beam angle"
        ],
        [
          "120°",
          "120°"
        ]
      ],
      [
        [
          "防护等级",
          "IP rating"
        ],
        [
          "IP65",
          "IP65"
        ]
      ],
      [
        [
          "外形尺寸",
          "Dimensions"
        ],
        [
          "1200 × 32 × 35 mm (±2 mm)",
          "1200 × 32 × 35 mm (±2 mm)"
        ]
      ],
      [
        [
          "材质与净重",
          "Materials and weight"
        ],
        [
          "铝合金与 PC，320 g",
          "Aluminium alloy and PC, 320 g"
        ]
      ],
      [
        [
          "整灯色温与显色指数",
          "Fixture CCT and CRI"
        ],
        [
          "5000 K / Ra 80",
          "5000 K / Ra 80"
        ]
      ],
      [
        [
          "光通量与发光效率",
          "Output and efficacy"
        ],
        [
          "3960 lm / 110 lm/W",
          "3960 lm / 110 lm/W"
        ]
      ],
      [
        [
          "频率与功率因数",
          "Frequency and PF"
        ],
        [
          "50/60 Hz / 0.6",
          "50/60 Hz / 0.6"
        ]
      ],
      [
        [
          "控制接口",
          "Control interfaces"
        ],
        [
          "Bluetooth Mesh、RS-485 Modbus RTU",
          "Bluetooth Mesh, RS-485 Modbus RTU"
        ]
      ]
    ],
    "ask": [
      "请说明需要独立调节的光色、每日补光时段及现有控制设备。",
      "Tell us which channels you need to control, your daily schedule and the controller you use."
    ],
    "images": [
      "t8-five",
      "rack-lighting",
      "rack-model",
      "canopy-ppfd"
    ],
    "page": 3
  },
  {
    "id": "round",
    "name": [
      "80 W UFO 可调光谱植物灯",
      "80 W UFO grow light"
    ],
    "short": [
      "灯盘直径 330 mm，可用手机分组调节光色与亮度。",
      "Group the 330 mm fixtures in the app to set colour and brightness."
    ],
    "desc": [
      "在手机应用中选择灯组，按生长阶段设定白光、红光和蓝光的比例及每日补光时长。总亮度与红光强度均可在 0–100% 之间调节。",
      "Choose a group in the app and set the white, red and blue mix and daily lighting hours for each growth stage. Overall brightness and red intensity each adjust from 0 to 100%."
    ],
    "specs": [
      [
        [
          "产品型号",
          "Model"
        ],
        [
          "UFO-Yo-DIM-RWB20",
          "UFO-Yo-DIM-RWB20"
        ]
      ],
      [
        [
          "额定功率",
          "Rated power"
        ],
        [
          "80 W",
          "80 W"
        ]
      ],
      [
        [
          "交流输入",
          "AC input"
        ],
        [
          "110–240 V · 50/60 Hz",
          "110–240 V · 50/60 Hz"
        ]
      ],
      [
        [
          "直径 × 高度",
          "Diameter × height"
        ],
        [
          "330 mm × 31.5 mm",
          "330 mm × 31.5 mm"
        ]
      ],
      [
        [
          "发光角度",
          "Beam angle"
        ],
        [
          "120°",
          "120°"
        ]
      ],
      [
        [
          "白光",
          "White"
        ],
        [
          "4000 K",
          "4000 K"
        ]
      ],
      [
        [
          "红光 / 蓝光",
          "Red / blue"
        ],
        [
          "660 nm / 450 nm",
          "660 nm / 450 nm"
        ]
      ],
      [
        [
          "控制方式",
          "Control"
        ],
        [
          "手机应用、电脑或 PLC",
          "Mobile app, PC or PLC"
        ]
      ],
      [
        [
          "通信协议",
          "Communication"
        ],
        [
          "蓝牙 Mesh、RS-485 Modbus RTU",
          "Bluetooth Mesh, RS-485 Modbus RTU"
        ]
      ],
      [
        [
          "灯体与透镜",
          "Housing and lens"
        ],
        [
          "铝合金灯体、PC 透镜",
          "Aluminium alloy housing, polycarbonate lens"
        ]
      ],
      [
        [
          "防护等级",
          "IP rating"
        ],
        [
          "IP65",
          "IP65"
        ]
      ],
      [
        [
          "质保期限",
          "Warranty"
        ],
        [
          "2 年",
          "2 years"
        ]
      ]
    ],
    "ask": [
      "请提供作物种类、种植区长宽、灯具到冠层的距离和目标光照强度，方便我们估算灯具数量与间距。详见产品册第 5 页。",
      "For a lighting plan, share your crop, the length and width of the growing area, the distance from the lights to the canopy and your target light level. See page 5 of the catalogue."
    ],
    "group": "lighting",
    "images": [
      "ufo-80",
      "greenhouse",
      "test",
      "array",
      "mobile"
    ],
    "page": 5
  },
  {
    "id": "control",
    "name": [
      "8 路植物灯光谱控制柜",
      "8-circuit spectrum cabinet"
    ],
    "short": [
      "整柜最大负载 3 kW，可分区控制三路或五路光谱灯。",
      "Set separate schedules for three- or five-channel lights, up to 3 kW in total."
    ],
    "desc": [
      "在触摸屏上将灯具分组，为每个区域设置开关时间和循环任务。通过手机或网页可查看实时和历史数据，监测项目取决于已安装的传感器。",
      "Group lights on the touchscreen and set timers and repeating cycles for each zone. View live and historical readings on a phone or in a browser, depending on the sensors installed."
    ],
    "specs": [
      [
        [
          "控制路数",
          "Circuits"
        ],
        [
          "8",
          "8"
        ]
      ],
      [
        [
          "整柜最大负载",
          "Max. total load"
        ],
        [
          "3 kW",
          "3 kW"
        ]
      ],
      [
        [
          "输入电压",
          "Input voltage"
        ],
        [
          "110–240 V",
          "110–240 V"
        ]
      ],
      [
        [
          "柜体尺寸",
          "Dimensions"
        ],
        [
          "600 × 500 × 220 mm",
          "600 × 500 × 220 mm"
        ]
      ],
      [
        [
          "防护等级",
          "IP rating"
        ],
        [
          "IP65",
          "IP65"
        ]
      ],
      [
        [
          "分区设置",
          "Lighting zones"
        ],
        [
          "用触摸屏分组，设置定时和循环任务",
          "Group lights on the touchscreen and set timers and repeating cycles."
        ]
      ],
      [
        [
          "三路光谱灯具",
          "3-channel lights"
        ],
        [
          "白光、红光、蓝光",
          "White, red and blue"
        ]
      ],
      [
        [
          "五路光谱灯具",
          "5-channel lights"
        ],
        [
          "白光、红光、蓝光、远红光、紫光",
          "White, red, blue, far-red and violet"
        ]
      ],
      [
        [
          "单灯功率示例",
          "Fixture examples"
        ],
        [
          "15 W、24 W、36 W、80 W、200 W",
          "15 W, 24 W, 36 W, 80 W and 200 W"
        ]
      ],
      [
        [
          "远程监测",
          "Monitoring"
        ],
        [
          "手机或网页可查看实时数据和历史记录。环境数据取决于所装传感器。",
          "View live data and history on a phone or in a browser. Readings depend on the sensors installed."
        ]
      ]
    ],
    "ask": [
      "请列出种植区数量、各区灯具数量，以及需要监测的数据或联动的设备。",
      "Please list your zones, the number of lights in each zone, and any readings or equipment you want to monitor or control."
    ],
    "group": "control",
    "images": [
      "spectrum-8",
      "cabinet"
    ],
    "page": 6
  },
  {
    "id": "remote",
    "group": "control",
    "name": [
      "16 路物联网远程控制柜",
      "16-circuit remote cabinet"
    ],
    "short": [
      "整柜最大负载 40 kW，可远程控制温室照明、通风和供水。",
      "Control lights, ventilation and pumps remotely, up to 40 kW in total."
    ],
    "desc": [
      "通过手机或电脑启停温室设备。接入 RS-485 传感器后，还可远程查看环境数据。",
      "Switch greenhouse equipment on and off from a phone or computer. Connect RS-485 sensors to monitor environmental readings remotely."
    ],
    "specs": [
      [
        [
          "控制路数",
          "Circuits"
        ],
        [
          "16",
          "16"
        ]
      ],
      [
        [
          "整柜最大负载",
          "Max. total load"
        ],
        [
          "40 kW",
          "40 kW"
        ]
      ],
      [
        [
          "输入电压",
          "Input voltage"
        ],
        [
          "220 V",
          "220 V"
        ]
      ],
      [
        [
          "柜体尺寸",
          "Dimensions"
        ],
        [
          "1600 × 600 × 370 mm",
          "1600 × 600 × 370 mm"
        ]
      ],
      [
        [
          "防护等级",
          "IP rating"
        ],
        [
          "IP65",
          "IP65"
        ]
      ],
      [
        [
          "控制端",
          "Control devices"
        ],
        [
          "手机、电脑",
          "Phone or computer"
        ]
      ],
      [
        [
          "通信与监测",
          "Communication"
        ],
        [
          "支持 MQTT，通过 RS-485 接入传感器",
          "MQTT support and RS-485 sensor connections"
        ]
      ],
      [
        [
          "可控设备",
          "Equipment"
        ],
        [
          "植物灯、空调、大棚顶窗、新风系统、水泵、卷帘机和循环水泵",
          "Grow lights, air conditioners, roof vents, fresh-air systems, water pumps, curtain motors and circulation pumps"
        ]
      ]
    ],
    "ask": [
      "请列出需单独启停的设备、各台设备的功率与电压，以及所用的传感器。",
      "List the devices that need separate switching, their power and voltage ratings, and the sensors in use."
    ],
    "images": [
      "remote-16"
    ],
    "page": 7
  },
  {
    "id": "units",
    "group": "growing",
    "name": [
      "多层智能种植机",
      "Multi-tier growing units"
    ],
    "short": [
      "二至五层可选，提供 18–72 个种植位，另有 76 个育苗位。",
      "Choose from 18 to 72 growing sites, plus a separate nursery with 76 sites."
    ],
    "desc": [
      "每个种植层有 18 个种植位。底层独立育苗区另有 76 个育苗位，不计入种植位总数。选择下方款式可查看对应尺寸。",
      "Each growing tier has 18 sites. A separate nursery at the base holds 76 seedlings. Select a model to see its dimensions."
    ],
    "specs": [
      [
        [
          "输入电压",
          "Input voltage"
        ],
        [
          "110–240 V",
          "110–240 V"
        ]
      ],
      [
        [
          "喷雾与循环",
          "Misting and circulation"
        ],
        [
          "定时喷雾，循环水泵可定时运行",
          "Timed misting and a timer-controlled circulation pump"
        ]
      ]
    ],
    "ask": [
      "请告诉我们种植的作物、场地净高及所需的种植位数量。",
      "Please share your crop, available height and the number of growing sites you need."
    ],
    "images": [
      "growing-units",
      "unit-2",
      "unit-3",
      "unit-4",
      "unit-5"
    ],
    "page": 8,
    "variants": [
      {
        "id": "unit-2",
        "name": [
          "二层智能种植机",
          "Two-tier growing unit"
        ],
        "specs": [
          [
            [
              "二层种植机",
              "Two-tier unit"
            ],
            [
              "1 个种植层",
              "1 growing tier"
            ]
          ],
          [
            [
              "种植位总数",
              "Total growing sites"
            ],
            [
              "18 个",
              "18"
            ]
          ],
          [
            [
              "底层育苗位",
              "Seedling sites at base"
            ],
            [
              "76 个",
              "76"
            ]
          ],
          [
            [
              "长 × 宽 × 高",
              "L × W × H"
            ],
            [
              "811 × 433 × 1616 mm",
              "811 × 433 × 1616 mm"
            ]
          ],
          [
            [
              "种植区净高",
              "Growing clearance"
            ],
            [
              "839 mm，适合较高作物",
              "839 mm for taller crops"
            ]
          ],
          [
            [
              "育苗区净高",
              "Nursery clearance"
            ],
            [
              "210 mm",
              "210 mm"
            ]
          ],
          [
            [
              "托盘侧边高",
              "Tray side height"
            ],
            [
              "63 mm",
              "63 mm"
            ]
          ]
        ]
      },
      {
        "id": "unit-3",
        "name": [
          "三层智能种植机",
          "Three-tier growing unit"
        ],
        "specs": [
          [
            [
              "三层种植机",
              "Three-tier unit"
            ],
            [
              "2 个种植层",
              "2 growing tiers"
            ]
          ],
          [
            [
              "种植位总数",
              "Total growing sites"
            ],
            [
              "36 个",
              "36"
            ]
          ],
          [
            [
              "底层育苗位",
              "Seedling sites at base"
            ],
            [
              "76 个",
              "76"
            ]
          ],
          [
            [
              "估算长 × 宽 × 高",
              "Estimated L × W × H"
            ],
            [
              "811 × 433 × 1679 mm，安装前核实",
              "811 × 433 × 1679 mm. Check before installation."
            ]
          ]
        ]
      },
      {
        "id": "unit-4",
        "name": [
          "四层智能种植机",
          "Four-tier growing unit"
        ],
        "specs": [
          [
            [
              "四层种植机",
              "Four-tier unit"
            ],
            [
              "3 个种植层",
              "3 growing tiers"
            ]
          ],
          [
            [
              "种植位总数",
              "Total growing sites"
            ],
            [
              "54 个",
              "54"
            ]
          ],
          [
            [
              "底层育苗位",
              "Seedling sites at base"
            ],
            [
              "76 个",
              "76"
            ]
          ],
          [
            [
              "估算长 × 宽 × 高",
              "Estimated L × W × H"
            ],
            [
              "811 × 433 × 1742 mm，安装前核实",
              "811 × 433 × 1742 mm. Check before installation."
            ]
          ]
        ]
      },
      {
        "id": "unit-5",
        "name": [
          "五层智能种植机",
          "Five-tier growing unit"
        ],
        "specs": [
          [
            [
              "五层种植机",
              "Five-tier unit"
            ],
            [
              "4 个种植层",
              "4 growing tiers"
            ]
          ],
          [
            [
              "种植位总数",
              "Total growing sites"
            ],
            [
              "72 个",
              "72"
            ]
          ],
          [
            [
              "底层育苗位",
              "Seedling sites at base"
            ],
            [
              "76 个",
              "76"
            ]
          ],
          [
            [
              "长 × 宽 × 高",
              "L × W × H"
            ],
            [
              "811 × 433 × 1805 mm",
              "811 × 433 × 1805 mm"
            ]
          ],
          [
            [
              "适用作物",
              "Crop"
            ],
            [
              "分层种植叶菜",
              "Leafy greens on four tiers"
            ]
          ],
          [
            [
              "育苗区净高",
              "Nursery clearance"
            ],
            [
              "210 mm",
              "210 mm"
            ]
          ],
          [
            [
              "托盘侧边高",
              "Tray side height"
            ],
            [
              "63 mm",
              "63 mm"
            ]
          ]
        ]
      }
    ]
  },
  {
    "id": "ai-grow-cabinet",
    "group": "growing",
    "name": [
      "AI 全自动种植机",
      "Automated AI grow cabinet"
    ],
    "short": [
      "AI 每天监测蔬菜长势，自动调节光谱。您可以远程查看菜苗，调节柜内环境。",
      "AI tracks growth daily and adjusts the light spectrum. Watch your crops and adjust growing conditions remotely."
    ],
    "desc": [
      "6 个 AI 摄像头每天监测作物长势，系统据此自动调节 18 条植物灯的光谱。您可以在柜体侧面的触摸屏上设置调肥、加温和加湿规则，让系统自动执行。",
      "Six AI cameras monitor crop growth daily. The cabinet uses these images to adjust the spectrum of 18 light bars automatically. Set rules for nutrient dosing, heating and humidification on the side touchscreen."
    ],
    "specs": [
      [
        [
          "尺寸（长 × 宽 × 高）",
          "Dimensions (L × W × H)"
        ],
        [
          "2860 × 780 × 2270 mm",
          "2860 × 780 × 2270 mm"
        ]
      ],
      [
        [
          "总功率",
          "Total power"
        ],
        [
          "约 3 kW",
          "Approx. 3 kW"
        ]
      ],
      [
        [
          "AI 调光谱植物灯",
          "AI-controlled grow light bars"
        ],
        [
          "18 条",
          "18"
        ]
      ],
      [
        [
          "AI 摄像头",
          "AI cameras"
        ],
        [
          "6 个",
          "6"
        ]
      ],
      [
        [
          "水培盘",
          "Hydroponic trays"
        ],
        [
          "6 个",
          "6"
        ]
      ],
      [
        [
          "循环水泵",
          "Circulation pump"
        ],
        [
          "1 个",
          "1"
        ]
      ],
      [
        [
          "调肥系统",
          "Nutrient dosing system"
        ],
        [
          "1 套",
          "1"
        ]
      ],
      [
        [
          "空调",
          "Air conditioning unit"
        ],
        [
          "1 套",
          "1"
        ]
      ],
      [
        [
          "新风系统",
          "Fresh air ventilation system"
        ],
        [
          "1 套",
          "1"
        ]
      ],
      [
        [
          "本地触摸屏",
          "Local touchscreen"
        ],
        [
          "设置调肥、加温和加湿的自动运行规则",
          "Set rules for automatic nutrient dosing, heating and humidification"
        ]
      ],
      [
        [
          "远程控制",
          "Remote access"
        ],
        [
          "联网后可随时查看实时画面，调节种植环境",
          "Watch a live video feed and adjust growing conditions from anywhere with an internet connection"
        ]
      ]
    ],
    "ask": [
      "需要种植指导时，亦欧星球可与种植专家一起远程查看作物长势，协助您调节光谱、温度和施肥量。",
      "Yiou works with cultivation experts who can check your crops remotely and help fine-tune the light spectrum, temperature and nutrient doses."
    ],
    "images": [
      "ai-grow-cabinet"
    ],
    "page": 10
  },
  {
    "id": "racks",
    "name": [
      "多层水培种植架",
      "Multi-tier hydroponic racks"
    ],
    "short": [
      "利用室内垂直空间分层种植水培叶菜",
      "Grow leafy greens on stacked shelves with LED lighting and recirculating nutrients."
    ],
    "desc": [
      "将水培槽分层布置，配合植物灯和循环营养液，在室内种植叶菜。安装前可用三维模型比较灯具间距和高度，查看作物冠层的模拟受光分布。",
      "Stacked growing channels, LED lights and recirculating nutrient solution support indoor leafy green production. Before installation, we can model how fixture spacing and height affect light distribution across the crop canopy."
    ],
    "specs": [
      [
        [
          "种植布局",
          "Layout"
        ],
        [
          "室内多层种植架",
          "Stacked indoor racks"
        ]
      ],
      [
        [
          "适用作物",
          "Crop"
        ],
        [
          "水培叶菜",
          "Hydroponic leafy greens"
        ]
      ],
      [
        [
          "补光方式",
          "Lighting"
        ],
        [
          "分层 LED 补光",
          "LED lighting on each tier"
        ]
      ],
      [
        [
          "供液方式",
          "Nutrient delivery"
        ],
        [
          "营养液循环供给",
          "Recirculating nutrient solution"
        ]
      ],
      [
        [
          "布光设计",
          "Lighting design"
        ],
        [
          "三维建模与冠层光照仿真",
          "3D layout and canopy light simulation"
        ]
      ]
    ],
    "ask": [
      "请提供房间长宽、净高、计划种植的作物和需要保留的设备尺寸。",
      "Please share the room dimensions, clear ceiling height, planned crops and dimensions of any equipment you want to keep."
    ],
    "group": "growing",
    "images": [
      "hydroponics",
      "vertical",
      "rack-lighting",
      "rack-model",
      "canopy-ppfd"
    ],
    "page": 11
  },
  {
    "id": "container",
    "name": [
      "集装箱式移动植物工厂",
      "Container farm"
    ],
    "short": [
      "按场地尺寸和作物需求定制舱体、种植架及操作通道。",
      "Fit the container, racks and aisle to your space and crop."
    ],
    "desc": [
      "根据可用空间、作物和计划日产量定制保温冷藏集装箱，确定种植架布局与操作通道宽度。叶菜水培区可循环供给营养液，并按区域设置补光时段。详见产品册第 12 页。",
      "We size the insulated, refrigerated container and plan the rack layout and aisle width around your available space, crop and daily harvest target. For leafy greens, the system recirculates nutrient solution and lets you schedule lighting by zone. See page 12 of the catalogue."
    ],
    "specs": [
      [
        [
          "舱体",
          "Enclosure"
        ],
        [
          "保温冷藏集装箱",
          "Insulated refrigerated container"
        ]
      ],
      [
        [
          "尺寸与布局",
          "Sizing and layout"
        ],
        [
          "按场地定制舱体尺寸、种植架布局和通道宽度",
          "Custom dimensions, rack layout and aisle width"
        ]
      ],
      [
        [
          "舱内设备",
          "Equipment"
        ],
        [
          "多层种植架、LED 灯与灌溉系统",
          "Multi-tier racks, LED lights and irrigation"
        ]
      ],
      [
        [
          "叶菜水培",
          "Leafy greens"
        ],
        [
          "营养液循环与分区定时补光",
          "Recirculating nutrients and timed lighting by zone"
        ]
      ],
      [
        [
          "环境监测",
          "Monitoring"
        ],
        [
          "温度、湿度与光照，按传感器配置",
          "Temperature, humidity and light with suitable sensors"
        ]
      ]
    ],
    "ask": [
      "请提供可用空间的长、宽、高，作物品种、计划日产量及现场供水和供电条件。",
      "Please send the available length, width and height, your crop, daily harvest target and details of your water and power supplies."
    ],
    "group": "growing",
    "images": [
      "container-interior",
      "container",
      "vertical",
      "barley-trays"
    ],
    "page": 12
  },
  {
    "id": "barley",
    "name": [
      "大麦水培牧草系统",
      "Hydroponic barley fodder system"
    ],
    "short": [
      "多层托盘配合定时喷灌，可分批播种和采收大麦苗。",
      "Stagger harvests with stacked trays and timed spray irrigation."
    ],
    "desc": [
      "在多层托盘中分批播种大麦，配合定时喷灌、通风和温湿度调控培育大麦苗。根据牧场每天的鲜草需求安排各批次的播种和采收时间。",
      "Grow barley sprouts in stacked trays with timed irrigation, ventilation, and temperature and humidity control. Stagger sowing and harvesting to match your farm’s daily demand for fresh fodder."
    ],
    "specs": [
      [
        [
          "种植方式",
          "Growing method"
        ],
        [
          "多层托盘水培",
          "Stacked hydroponic trays"
        ]
      ],
      [
        [
          "灌溉方式",
          "Irrigation"
        ],
        [
          "定时喷灌",
          "Timed spray irrigation"
        ]
      ],
      [
        [
          "环境调节",
          "Climate control"
        ],
        [
          "通风、温度与湿度调节",
          "Ventilation, temperature and humidity control"
        ]
      ],
      [
        [
          "生产安排",
          "Production schedule"
        ],
        [
          "分批播种与采收",
          "Staggered sowing and harvesting"
        ]
      ]
    ],
    "ask": [
      "请说明每天需要的鲜草重量、可用空间、项目所在地和现场水电条件。",
      "Please share your daily fresh fodder requirement by weight, available space, location, and water and power supplies."
    ],
    "group": "growing",
    "images": [
      "barley-trays",
      "barley",
      "container-interior"
    ],
    "page": 12
  }
];
const photos = {
  "ai-grow-cabinet": {
    "title": [
      "AI 全自动种植机",
      "Automated AI grow cabinet"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ],
    "ext": "png"
  },
  "hydroponics-tiers": {
    "title": ["红蓝白分层补光", "Red, blue & white LEDs"],
    "credit": ["示意图", "Illustration"],
    "alt": ["多层水培架，上层红光、中层蓝光、下层白光", "Hydroponic racks with red grow lights on the top tier, blue on the middle tier and white on the bottom tier"]
  },
  "hydroponics": {
    "title": [
      "多层水培架",
      "Hydroponic racks"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "nursery": {
    "title": [
      "实验室育苗",
      "Seedling research"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "greenhouse": {
    "title": [
      "温室圆形补光灯",
      "Greenhouse lighting"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "linear": {
    "title": [
      "线性植物灯系列外观",
      "Linear grow light detail"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "detail": {
    "title": [
      "双排灯珠与端盖",
      "LED rows and end cap"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "ppfd": {
    "title": [
      "冠层 PPFD 分布",
      "Canopy PPFD distribution"
    ],
    "credit": [
      "仿真示例",
      "Simulation"
    ]
  },
  "circular": {
    "title": [
      "圆形植物灯外观",
      "Circular grow light"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "test": {
    "title": [
      "圆形灯点亮测试",
      "Fixture test"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "array": {
    "title": [
      "圆形灯盘细节",
      "LED array"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "mobile": {
    "title": [
      "手机调光",
      "Mobile controls"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "controls": {
    "title": [
      "控制柜外观",
      "Control cabinet exterior"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "cabinet": {
    "title": [
      "植物灯控制柜内部",
      "Lighting control cabinet interior"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "container": {
    "title": [
      "种植舱内部",
      "Container farm interior"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "vertical": {
    "title": [
      "多层叶菜水培",
      "Leafy greens on stacked racks"
    ],
    "credit": [
      "示意图",
      "Illustration"
    ]
  },
  "model": {
    "title": [
      "多层种植架布局",
      "Multi-tier rack layout"
    ],
    "credit": [
      "三维模型",
      "3D model"
    ]
  },
  "barley": {
    "title": [
      "水培大麦牧草",
      "Hydroponic barley fodder"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "assembly": {
    "title": [
      "灯具装配车间",
      "Assembly benches"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "materials": {
    "title": [
      "型材备料区",
      "Materials storage"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "t8-demo": {
    "title": [
      "线性植物灯点亮效果",
      "Linear lights in operation"
    ],
    "credit": [
      "演示",
      "Demonstration"
    ]
  },
  "t8-five": {
    "title": [
      "五路 T8 双排灯珠与端盖",
      "Five-channel T8 LED rows and end cap"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "ufo-80": {
    "title": [
      "80 W UFO 灯盘",
      "80 W UFO LED array"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "spectrum-8": {
    "title": [
      "8 路光谱控制柜内部",
      "Inside the 8-circuit spectrum cabinet"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "remote-16": {
    "title": [
      "16 路物联网远程控制柜",
      "16-circuit remote control cabinet"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "growing-units": {
    "title": [
      "二至五层智能种植机",
      "Two- to five-tier growing units"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "unit-2": {
    "title": [
      "二层智能种植机",
      "Two-tier growing unit"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "unit-3": {
    "title": [
      "三层智能种植机",
      "Three-tier growing unit"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "unit-4": {
    "title": [
      "四层智能种植机",
      "Four-tier growing unit"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "unit-5": {
    "title": [
      "五层智能种植机",
      "Five-tier growing unit"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "tent": {
    "title": [
      "室内种植帐篷",
      "Indoor grow tent"
    ],
    "credit": [
      "场景示意图",
      "Illustration"
    ]
  },
  "tent-detail": {
    "title": [
      "帐篷观察窗与通风口",
      "Viewing window and ventilation port"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  },
  "barley-trays": {
    "title": [
      "多层水培大麦牧草",
      "Barley fodder on stacked trays"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "container-interior": {
    "title": [
      "种植舱内部",
      "Container farm interior"
    ],
    "credit": [
      "",
      ""
    ]
  },
  "rack-model": {
    "title": [
      "多层种植架布局",
      "Multi-tier rack layout"
    ],
    "credit": [
      "三维模型",
      "3D model"
    ]
  },
  "canopy-ppfd": {
    "title": [
      "冠层 PPFD 分布",
      "Canopy PPFD distribution"
    ],
    "credit": [
      "仿真示例",
      "Simulation"
    ]
  },
  "rack-lighting": {
    "title": [
      "育苗架补光",
      "Seedling rack lighting"
    ],
    "credit": [
      "场景示意图",
      "Illustration"
    ]
  },
  "smart-grow-tent": {
    "title": [
      "室内智能种植帐篷",
      "Smart indoor grow tent"
    ],
    "credit": [
      "产品示意图",
      "Product illustration"
    ]
  }
};
const scenes = [
  {image:'hydroponics-tiers', title:[["AI 自动可调", "光谱植物灯"], ["AI Grow Lights ", "with Automatic Spectrum Control"]], intro:["在智能种植帐篷内，AI 分析 4 个摄像头拍摄的作物图像，自动调节 10 条植物灯的光谱。", "In our smart grow tent, AI uses crop images from four cameras to adjust the spectrum of ten LED light bars."],action:['探索产品','Explore products'],filter:'all'},
  {image:'ai-grow-cabinet', title:[['AI 全自动','种植机'],['Automated AI','Grow Cabinet']], intro:['6 个摄像头每天监测作物长势，系统自动调整 18 条植物灯的光谱。您还可以远程查看作物、调节温度和施肥量。','Six cameras monitor plant growth each day. AI adjusts the spectrum of 18 lights, while you can check on crops and fine-tune the climate remotely.'],action:['查看种植机','View cabinet'],filter:'growing',product:'ai-grow-cabinet'},
  {image:'nursery',title:[['育苗补光','分区独立调节'],['Lighting for','seedling racks']],intro:['三路 T8 可调白、红、蓝光，五路款还可调紫光和远红光。育苗区与成株区可以分别设置补光时段。','Choose a three-channel T8 for white, red and blue light, or add violet and far-red with the five-channel model.'],action:['查看植物灯','View lights'],filter:'lighting'},
  {image:'greenhouse',title:[['温室补光','手机调节光色'],['Lighting for','greenhouses']],intro:['通过手机调节圆形植物灯的亮度与光色。告诉我们作物种类、覆盖面积和安装高度，方便选配灯具。','Control the brightness and colour of circular grow lights from your phone. We can help size your fixtures for the crop and mounting height.'],action:['查看植物灯','View lights'],filter:'lighting'}
];
const langParam=new URLSearchParams(location.search).get('lang');
let chosenTier = null;
let lang = langParam==='zh'||(langParam!=='en'&&document.documentElement.lang.startsWith('zh'))?0:1, scene=0, application=0, current=null, imgIndex=0;
const t=pair=>pair[lang];
const imgURL=key=> 'images/'+key+'.'+(photos[key].ext || 'webp');
const pdfURL=code=> 'catalogues/yiou-'+code+'.pdf';
const byID=key=>products.find(product=>product.id===key);
const caption=key=>[t(photos[key].title),t(photos[key].credit)].filter(Boolean).join(' · ');
const press=(el,flag)=>el.setAttribute('aria-pressed',String(flag));
const menu=$('#menu'), nav=$('#nav'), interest=$('#interest'), product=$('#product'), viewer=$('#viewer');
function setMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}
});
const sections=all('main>section');
const navLinks=all('#nav a');
function track(){
 const id=sections.filter(a=>a.getBoundingClientRect().top<window.innerHeight*.31).pop()?.id||'home';
 navLinks.forEach(a=>{if(a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
let scheduled=false;
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{track();scheduled=false})}},{passive:true});
const hero=$('.hero'), sceneCopy=$('.hero-copy'), playButton=$('#rotation');
const slideButtons=all('.slides button[aria-pressed]');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduceMotion.matches, inView=true, rotationTimer;
const sceneDelay=5000;
function setPlayback(){
 const label=paused?t(['继续轮播','Resume slideshow']):t(['暂停轮播','Pause slideshow']);
 playButton.hidden=false;
 playButton.setAttribute('aria-label',label);
 playButton.title=label;
 playButton.querySelector('path').setAttribute('d',paused?'M5 3L17 10 5 17Z':'M5 3h3.7v14H5zM11.3 3H15v14h-3.7z');
 sceneCopy.setAttribute('aria-live',paused?'polite':'off');
}
function scheduleSlide(){
 clearTimeout(rotationTimer);
 if (paused || document.hidden || !inView) return;
 const next=(scene+1)%scenes.length;
 const preload=new Image();
 preload.src=imgURL(scenes[next].image);
 rotationTimer=setTimeout(()=>{
  if(!product.open && !viewer.open && !nav.classList.contains('open') && !hero.querySelector('a:focus-visible')){
   selectScene(next);
  }else scheduleSlide();
 },sceneDelay);
}
function selectScene(i){
 scene=i;
 updateScene();
}
playButton.onclick=()=>{paused=!paused;setPlayback();scheduleSlide()};
reduceMotion.addEventListener('change',e=>{paused=e.matches;setPlayback();scheduleSlide()});
document.addEventListener('visibilitychange',scheduleSlide);
if ('IntersectionObserver' in window){
 new IntersectionObserver(([entry])=>{
  if(inView!==entry.isIntersecting){inView=entry.isIntersecting;scheduleSlide()}
 }).observe(hero);
}
// Reserve the tallest caption so the links below it stay still during rotation.
function fitScenes(){
 const probe=sceneCopy.cloneNode(true);
 probe.removeAttribute('aria-live');
 probe.setAttribute('aria-hidden','true');
 probe.style.cssText='position:absolute;visibility:hidden;pointer-events:none;min-height:0;width:'+sceneCopy.getBoundingClientRect().width+'px';
 sceneCopy.after(probe);
 let height=0;
 scenes.forEach((item,i)=>{
  const h=probe.querySelector('h1'), lines=t(item.title);
  h.classList.toggle('grow-title',i<2);
  h.replaceChildren(lines[0],Object.assign(document.createElement('em'),{textContent:lines[1]}));
  probe.querySelector('.intro').textContent=t(item.intro);
  height=Math.max(height,probe.offsetHeight);
 });
 probe.remove();
 sceneCopy.style.minHeight=height+'px';
}
let sceneResize;
window.addEventListener('resize',()=>{cancelAnimationFrame(sceneResize);sceneResize=requestAnimationFrame(fitScenes)});
document.fonts?.ready.then(fitScenes);
function updateScene(){
 const s=scenes[scene], nodes=t(s.title);
 const heading=$('.hero h1');
 heading.classList.toggle('grow-title',scene<2);
 heading.replaceChildren(nodes[0],Object.assign(document.createElement('em'),{textContent:nodes[1]}));
 $('.intro').textContent=t(s.intro);
 $('#explore').textContent=t(s.action);
 $('#explore').href=s.product?productURL(s.product):'#products';
 const pic=$('.scene-img');
 if(pic.getAttribute('src')!==imgURL(s.image)){
  pic.src=imgURL(s.image);
  if(!reduceMotion.matches){
   pic.animate([{opacity:.25},{opacity:1}],{duration:460,easing:'ease-out'});
   sceneCopy.animate([{opacity:.45},{opacity:1}],{duration:350,easing:'ease-out'});
  }
 }
 hero.classList.toggle('cabinet-scene',s.image==='ai-grow-cabinet');
 pic.alt=photos[s.image].alt?t(photos[s.image].alt):caption(s.image);
 $('.credit').textContent=caption(s.image);
 slideButtons.forEach((button,i)=>press(button,i===scene));
 setPlayback();scheduleSlide();
}
slideButtons.forEach((button,i)=>button.onclick=()=>selectScene(i));
function swipe(el,fn){
 let start=null;
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0],dx=end.screenX-start.screenX,dy=end.screenY-start.screenY;
  if(Math.abs(dx)>54&&Math.abs(dy)<Math.abs(dx)*.5)fn(dx<0?1:-1);
  start=null;
 },{passive:true});
}
swipe(hero,dir=>selectScene((scene+dir+scenes.length)%scenes.length));
function filter(tag){
 all('.filters button').forEach(b=>press(b,b.dataset.filter===tag));
 all('.card').forEach(card=>card.hidden=tag!=='all'&&card.dataset.group!==tag);
}
all('.filters button').forEach(b=>b.onclick=()=>filter(b.dataset.filter));
$('#explore').onclick=()=>{if(!scenes[scene].product)filter(scenes[scene].filter)};
function picture(button,key,short=false){
 const image=button.querySelector('img'), title=caption(key);
 button.dataset.photo=key;
 if(image.getAttribute('src')!==imgURL(key)&&image.src!==imgURL(key))image.src=imgURL(key);
 image.alt=title;button.querySelector('span').textContent=short?t(photos[key].title):title;
 button.setAttribute('aria-label',t(['放大查看','Enlarge'])+' '+title);
}
function enlarge(key){
 $('#full').src=imgURL(key);$('#full').alt=caption(key);
 $('#viewname').textContent=caption(key);viewer.showModal();
}
all('[data-photo]').forEach(b=>b.onclick=()=>enlarge(b.dataset.photo));
all('dialog').forEach(dialog=>{
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const rect=dialog.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
 });
});
function showProductPhoto(i){
 imgIndex=i;
 picture($('.product-photo'),current.images[i]);
 all('#thumbs button').forEach((b,j)=>press(b,j===i));
 if(current.variants){
  chosenTier = current.variants[i-1] || null;
  all('#variants button').forEach((b,j)=>press(b,j===i));
  const rows=chosenTier ? chosenTier.specs : current.variants.map(v=>[
   v.specs[0][0],[v.specs[1][1][0]+'种植位',v.specs[1][1][1]+' growing sites']
  ]);
  renderSpecs([...rows,...current.specs]);
 }
}
function renderSpecs(specs){
 $('#spec').replaceChildren(...specs.map(pair=>{
   const row=document.createElement('div');
   ['dt','dd'].forEach((el,i)=>row.append(Object.assign(document.createElement(el),{textContent:t(pair[i])})));
   return row;
 }));
}
const productURL=id=>'product-'+id+t(['-zh.html','-en.html']);
function openProduct(id){
 $('#product-page').href=productURL(id);
 current=byID(id);
 chosenTier=null;
 $('#product-title').textContent=t(current.name);
 $('#desc').textContent=t(current.desc);$('#ask').textContent=t(current.ask);
 $('#kind').textContent=t({lighting:['植物照明','Grow lights'],control:['智能控制','Controls'],growing:['种植系统','Growing systems']}[current.group]);
 const link=$('#spec-pdf');
 link.href=pdfURL(lang?'en':'zh')+'#page='+current.page;
 link.textContent=t(['查看手册第 '+current.page+' 页 ↗','Catalogue · page '+current.page+' ↗']);
 const options=$('#variants');
 options.hidden=!current.variants;
 options.replaceChildren();
 if(current.variants){
  [t(['全系列','All']),...current.variants.map((_,i)=>t([(i+2)+' 层',(i+2)+' tiers']))].forEach((name,i)=>{
   const b=document.createElement('button');
   b.textContent=name;
   b.onclick=()=>showProductPhoto(i);
   options.append(b);
  });
 }else renderSpecs(current.specs);
 $('#thumbs').replaceChildren(...current.images.map((key,i)=>{
   const b=document.createElement('button'),img=new Image();
   img.src=imgURL(key);img.alt='';b.setAttribute('aria-label',caption(key));b.append(img);b.onclick=()=>showProductPhoto(i);
   return b;
 }));
 $('#thumbs').hidden=current.images.length<2 || !!current.variants;showProductPhoto(0);
 product.showModal();product.scrollTop=0;
}
function normalClick(e){
 return !e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&!e.button;
}
all('.card').forEach(b=>b.onclick=e=>{
 if(!normalClick(e))return;
 e.preventDefault();
 openProduct(b.dataset.id);
});
$('#tent-specs').onclick=()=>openProduct('tent');
function stepProduct(dir){
 const n=current.images.length;
 showProductPhoto((imgIndex+dir+n)%n);
}
swipe($('.product-photo'),stepProduct);
product.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepProduct(e.key==='ArrowRight'?1:-1)}
});
$('#select-product').onclick=()=>{
 product.close();interest.value=chosenTier?.id || current.id;makeDraft();
 if(location.hash!=='#contact')location.hash='contact';
 else $('#contact').scrollIntoView();
 interest.focus({preventScroll:true});
};
function showPlan(i){
 application=i;
 all('.scenarios h3 button').forEach((button,j)=>{
  button.setAttribute('aria-expanded',String(j===i));
  document.getElementById(button.getAttribute('aria-controls')).hidden=j!==i;
 });
 picture($('.mainphoto'),['nursery','vertical','barley-trays','smart-grow-tent'][i]);
}
all('.scenarios h3 button').forEach((b,i)=>b.onclick=()=>{
 if(b.getAttribute('aria-expanded')==='true'){
  b.setAttribute('aria-expanded','false');
  document.getElementById(b.getAttribute('aria-controls')).hidden=true;
 }else showPlan(i);
});
function makeDraft(){
 const name=interest.value ? interest.selectedOptions[0].textContent : t(['种植项目','a growing project']);
 const qty=$('#quantity').value.trim(), msg=$('#message').value.trim();
 const lines=[t(['周先生，您好！我想咨询'+name+'。','Hello Zhou, I would like to discuss '+name+'.'])];
 if(qty)lines.push(t(['数量或面积','Quantity or area'])+'  '+qty);
 if(msg)lines.push(msg);
 lines.push(t(['谢谢！','Thank you.']));
 const body=encodeURIComponent(lines.join('\n'));
 $('#email').href='mailto:zhoujunzhong981@gmail.com?subject='+encodeURIComponent('Yiou Network | '+name)+'&body='+body;
 $('#whatsapp').href='https://wa.me/8617666060607?text='+body;
}
[interest,$('#quantity'),$('#message')].forEach(field=>field.addEventListener('input',makeDraft));
interest.addEventListener('change',makeDraft);
let timer;
$('#copy').onclick=async()=>{
 const number='+8617666060607';
 let copied=false;
 try{await navigator.clipboard.writeText(number);copied=true}catch{
  const tmp=document.createElement('textarea');tmp.value=number;tmp.style.position='fixed';tmp.style.top='0';
  document.body.append(tmp);tmp.select();try{copied=document.execCommand('copy')}catch{}tmp.remove();$('#copy').focus({preventScroll:true});
 }
 const notice=$('#notice');notice.textContent=copied?t(['微信号码已复制','WeChat number copied']):number;notice.classList.add('on');
 clearTimeout(timer);timer=setTimeout(()=>notice.classList.remove('on'),2600);
};
const trans=all('[data-zh]').map(n=>[n,[n.dataset.zh,n.dataset.en??n.textContent]]);
const labels=all('[data-zh-label]').map(n=>[n,[n.dataset.zhLabel,n.dataset.enLabel??n.getAttribute('aria-label')]]);
const hints=all('[data-zh-placeholder]').map(n=>[n,[n.dataset.zhPlaceholder,n.dataset.enPlaceholder??n.placeholder]]);
function localize(){
 const chosen=interest.value;
 document.documentElement.lang=lang?'en':'zh-CN';
 document.title=t(["AI 自动可调光谱植物灯 | 亦欧星球", "AI Grow Lights with Automatic Spectrum Control | Yiou Network"]);
 const description=t(["亦欧星球 AI 自动可调光谱植物灯根据作物图像自动调节光谱。查看智能种植帐篷、T8 植物灯、光谱控制柜和室内水培系统的产品参数，下载中英文手册。", "Yiou AI grow lights adjust the light spectrum automatically based on crop images. Explore smart grow tents, LED grow lights, controls and hydroponic systems."]);
 $('meta[name=description]').content=description;
 $('meta[property="og:title"]').content=document.title;
 $('meta[property="og:description"]').content=description;
 const canonical=$('link[hreflang="'+(lang?'en':'zh-Hans')+'"]').href;
 $('link[rel=canonical]').href=canonical;
 $('meta[property="og:url"]').content=canonical;
 $('#language').href=lang?'zh.html':'./';
 trans.forEach(([el,pair])=>el.textContent=t(pair));interest.value=chosen;
 labels.forEach(([el,pair])=>el.setAttribute('aria-label',t(pair)));
 hints.forEach(([el,pair])=>el.placeholder=t(pair));
 $('#language span').textContent=t(['EN','中文']);
 $('#language').setAttribute('aria-label',t(['Switch to English','切换为中文']));
 $('#catalogue').href=pdfURL(lang?'en':'zh');
 $('#catalogue').download=t(['Yiou-产品选型手册.pdf','Yiou-Grow-Lights-and-Indoor-Farms.pdf']);
 all('.gallery button').forEach(button=>picture(button,button.dataset.photo,true));
 all('.card').forEach(b=>{
  b.querySelector('img').alt=caption(b.dataset.image);
  b.href=productURL(b.dataset.id);
 });
 fitScenes();updateScene();showPlan(application);makeDraft();track();
}
function updateAddress(){
 if(!/^https?:$/.test(location.protocol))return;
 const url=new URL(lang?'./':'zh.html',location.href);
 url.search=location.search;
 url.searchParams.delete('lang');
 url.hash=location.hash;
 history.replaceState(null,'',url);
}
$('#language').onclick=e=>{
 if(!normalClick(e))return;
 e.preventDefault();
 lang=1-lang;
 localize();
 updateAddress();
};
const wanted=new URLSearchParams(location.search).get('interest');
if(wanted&&[...interest.options].some(o=>o.value===wanted))interest.value=wanted;
localize();
if(langParam==='en'||langParam==='zh')updateAddress();
})();
