/* =========================================================
   SINGH TRADING COMPANY - STC TOOLS
   COMPLETE PRODUCT SYSTEM
   PRICE LIST 2026-2027
   CATEGORY + SEARCH + SORT + WISHLIST
   WHATSAPP + EMAIL + POPUPS
========================================================= */


/* =========================================================
   BUSINESS SETTINGS
========================================================= */

const WHATSAPP_NUMBER = "918700332031";

const BUSINESS_EMAIL = "info.stctools@gmail.com";

const STORAGE_KEY = "singh_trading_wishlist";


/* =========================================================
   PRODUCT DATABASE
   SOURCE: STC TOOLS PRICE LIST 2026-2027
========================================================= */

const products = [

    /* =====================================================
       POWER TOOLS
    ===================================================== */

    {
        id: "STC-01",
        name: "Angle Grinder 801",
        category: "Power Tools",
        description: "Angle Grinder 801",
        Model: "STC-01",
        packaging: "Carton - 10 Pcs",
        price: "₹900/-",
        image: "../IMG/Products/Angle Grinder 801.png",
        badge: "POPULAR"
    },

    {
        id: "STC-02",
        name: "Electric Drill 13mm",
        category: "Power Tools",
        description: "Electric Drill 13mm",
        Model: "STC-02",
        packaging: "Carton - 10 Pcs",
        price: "₹1,800/-",
        image: "../IMG/Products/electric-drill-13mm.jpg",
        badge: ""
    },

    {
        id: "STC-03",
        name: "Electric Drill 10mm",
        category: "Power Tools",
        description: "Electric Drill 10mm",
        Model: "STC-03",
        packaging: "Carton - 10 Pcs",
        price: "₹1,200/-",
        image: "../IMG/Products/electric-drill-10mm.jpg",
        badge: ""
    },

    {
        id: "STC-04",
        name: "Paint Mixer",
        category: "Power Tools",
        description: "Paint Mixer CM4SA",
        Model: "STC-04",
        packaging: "Carton - 5 Pcs",
        price: "₹3,300/-",
        image: "../IMG/Products/paint-mixer.jpg",
        badge: ""
    },

    {
        id: "STC-05",
        name: "Marble Cutter CM4SA",
        category: "Power Tools",
        description: "Marble Cutter CM4SA",
        Model: "STC-05",
        packaging: "Carton - 6 Pcs",
        price: "₹2,500/-",
        image: "../IMG/Products/marble-cutter.jpg",
        badge: "POPULAR"
    },

    {
        id: "STC-06",
        name: "Electric Blower",
        category: "Power Tools",
        description: "Electric Blower",
        Model: "STC-06",
        packaging: "Carton - 12 Pcs",
        price: "₹1,000/-",
        image: "../IMG/Products/electric-blower.jpg",
        badge: ""
    },

    {
        id: "STC-07-20",
        name: "Rotary Hammer 20mm",
        category: "Power Tools",
        description: "Rotary Hammer 20mm",
        Model: "STC-07",
        packaging: "Carton - 5 Pcs",
        price: "₹3,400/-",
        image: "../IMG/Products/rotary-hammer.jpg",
        badge: ""
    },

    {
        id: "STC-07-26",
        name: "Rotary Hammer 26mm",
        category: "Power Tools",
        description: "Rotary Hammer 26mm",
        Model: "STC-07",
        packaging: "Carton - 5 Pcs",
        price: "₹4,000/-",
        image: "../IMG/Products/rotary-hammer.jpg",
        badge: ""
    },

    {
        id: "STC-08",
        name: "Demolition Hammer 0810",
        category: "Power Tools",
        description: "Demolition Hammer 0810",
        Model: "STC-08",
        packaging: "Carton - 3 Pcs",
        price: "₹5,400/-",
        image: "../IMG/Products/demolition-hammer-0810.jpg",
        badge: ""
    },

    {
        id: "STC-09",
        name: "Demolition Hammer PH65",
        category: "Power Tools",
        description: "Demolition Hammer PH65",
        Model: "STC-09",
        packaging: "Carton - 1 Pc",
        price: "₹12,000/-",
        image: "../IMG/Products/demolition-hammer-ph65.jpg",
        badge: "PREMIUM"
    },

    {
        id: "STC-10",
        name: "Cut Off Machine 355mm",
        category: "Power Tools",
        description: "Cut Off Machine 355mm",
        Model: "STC-10",
        packaging: "Carton - 1 Pc",
        price: "₹16,000/-",
        image: "../IMG/Products/cut-off-machine-355mm.jpg",
        badge: "PREMIUM"
    },


    /* =====================================================
       ABRASIVES
    ===================================================== */

    {
        id: "STC-11",
        name: 'Cut Off Wheel 4" D/Net',
        category: "Abrasives",
        description: 'Cut Off Wheel 4" D/Net',
        Model: "STC-11",
        packaging: "Carton - 800 Pcs",
        price: "₹13/-",
        image: "../IMG/Products/cut-off-wheel-4-dnet.jpg",
        badge: ""
    },

    {
        id: "STC-12",
        name: 'Cut Off Wheel 4" 2in1',
        category: "Abrasives",
        description: 'Cut Off Wheel 4" 2in1',
        Model: "STC-12",
        packaging: "Carton - 800 Pcs",
        price: "₹18/-",
        image: "../IMG/Products/cut-off-wheel-4-2in1.jpg",
        badge: ""
    },

    {
        id: "STC-13",
        name: 'Cut Off Wheel 14" D/Net',
        category: "Abrasives",
        description: 'Cut Off Wheel 14" D/Net',
        Model: "STC-13",
        packaging: "Carton - 25 Pcs",
        price: "₹180/-",
        image: "../IMG/Products/cut-off-wheel-14-dnet.jpg",
        badge: ""
    },

    {
        id: "STC-14",
        name: 'Cut Off Wheel 14" S/Net',
        category: "Abrasives",
        description: 'Cut Off Wheel 14" S/Net',
        Model: "STC-14",
        packaging: "Carton - 25 Pcs",
        price: "₹190/-",
        image: "../IMG/Products/cut-off-wheel-14-snet.jpg",
        badge: ""
    },

    {
        id: "STC-15",
        name: 'Grinding Wheel 4"x6mm',
        category: "Abrasives",
        description: 'Grinding Wheel 4"x6mm',
        Model: "STC-15",
        packaging: "Carton - 200 Pcs",
        price: "₹32/-",
        image: "../IMG/Products/grinding-wheel.jpg",
        badge: ""
    },

    {
        id: "STC-16",
        name: "Flap Disc (100mm)",
        category: "Abrasives",
        description: "Flap Disc (100mm) - Grit 60,80,100,120",
        Model: "STC-16",
        packaging: "Carton - 200 Pcs",
        price: "Price not clearly listed in PDF",
        image: "../IMG/Products/flap-disc.jpg",
        badge: ""
    },

    {
        id: "STC-17",
        name: "Fiber Disc (125mm)",
        category: "Abrasives",
        description: "Fiber Disc (125mm) - Grit 36,60,80,100,120",
        Model: "STC-17",
        packaging: "Carton - 1000 Pcs",
        price: "₹14/-",
        image: "../IMG/Products/fiber-disc-125mm.jpg",
        badge: ""
    },

    {
        id: "STC-18",
        name: "Velcro Sandpaper (125mm)",
        category: "Abrasives",
        description: "Velcro Sandpaper (125mm) - Grit 36,60,80,100,120",
        Model: "STC-18",
        packaging: "Carton - 2000 Pcs",
        price: "₹6/-",
        image: "../IMG/Products/velcro-sandpaper.jpg",
        badge: ""
    },

    {
        id: "STC-19",
        name: 'Felt Buff Pad 4"',
        category: "Abrasives",
        description: 'Felt Buff Pad 4"',
        Model: "STC-19",
        packaging: "Carton - 400 Pcs",
        price: "₹72/-",
        image: "../IMG/Products/felt-buff-pad.jpg",
        badge: ""
    },

    {
        id: "STC-20",
        name: "Non Wooven Wheel 4x9 P",
        category: "Abrasives",
        description: "Non Wooven Wheel 4x9 P",
        Model: "STC-20",
        packaging: "Carton - 400 Pcs",
        price: "₹70/-",
        image: "../IMG/Products/non-wooven-wheel.jpg",
        badge: ""
    },

    {
        id: "STC-21",
        name: 'Fiber Disc PVC Pad 5"',
        category: "Abrasives",
        description: 'Fiber Disc PVC Pad 5"',
        Model: "STC-21",
        packaging: "Carton - 400 Pcs",
        price: "₹22/-",
        image: "../IMG/Products/fiber-disc-pvc-pad.jpg",
        badge: ""
    },

    {
        id: "STC-22",
        name: "PVC Pad For Velcro Sandpaper M-10 & M-14",
        category: "Abrasives",
        description: "PVC Pad For Velcro Sandpaper M-10 & M-14",
        Model: "STC-22",
        packaging: "Carton - 200 Pcs",
        price: "₹50/-",
        image: "../IMG/Products/pvc-pad.jpg",
        badge: ""
    },

    {
        id: "STC-23",
        name: 'Diamond Polishing Pad 4"',
        category: "Abrasives",
        description: 'Diamond Polishing Pad 4" - Grit 0,1,2,3,4,5,6',
        Model: "STC-23",
        packaging: "Carton - 200 Pcs",
        price: "₹92/-",
        image: "../IMG/Products/diamond-polishing-pad.jpg",
        badge: ""
    },


    /* =====================================================
       BLADES
    ===================================================== */

    {
        id: "STC-24-4X30",
        name: "TCT Saw Blade 4x30 T",
        category: "Blades",
        description: "TCT Saw Blade 4x30 T",
        Model: "STC-24",
        packaging: "Carton - 200 Pcs",
        price: "₹96/-",
        image: "../IMG/Products/tct-saw-blade.jpg",
        badge: ""
    },

    {
        id: "STC-24-4X40",
        name: "TCT Saw Blade 4x40 T",
        category: "Blades",
        description: "TCT Saw Blade 4x40 T",
        Model: "STC-24",
        packaging: "Carton - 200 Pcs",
        price: "₹104/-",
        image: "../IMG/Products/tct-saw-blade.jpg",
        badge: ""
    },

    {
        id: "STC-24-5X30",
        name: "TCT Saw Blade 5x30 T",
        category: "Blades",
        description: "TCT Saw Blade 5x30 T",
        Model: "STC-24",
        packaging: "Carton - 200 Pcs",
        price: "₹116/-",
        image: "../IMG/Products/tct-saw-blade.jpg",
        badge: ""
    },

    {
        id: "STC-24-5X40",
        name: "TCT Saw Blade 5x40 T",
        category: "Blades",
        description: "TCT Saw Blade 5x40 T",
        Model: "STC-24",
        packaging: "Carton - 200 Pcs",
        price: "₹128/-",
        image: "../IMG/Products/tct-saw-blade.jpg",
        badge: ""
    },

    {
        id: "STC-25-4X9T",
        name: 'Marble Blade 4x9 T',
        category: "Blades",
        description: 'Marble Blade 4x9 T',
        Model: "STC-25",
        packaging: "Carton - 200 Pcs",
        price: "₹92/-",
        image: "../IMG/Products/marble-blade.jpg",
        badge: ""
    },

    {
        id: "STC-25-4XRIM",
        name: "Marble Blade 4xRim",
        category: "Blades",
        description: "Marble Blade 4xRim",
        Model: "STC-25",
        packaging: "Carton - 200 Pcs",
        price: "₹120/-",
        image: "../IMG/Products/marble-blade.jpg",
        badge: ""
    },

    {
        id: "STC-25-4XTURBO",
        name: "Marble Blade 4xTurbo",
        category: "Blades",
        description: "Marble Blade 4xTurbo",
        Model: "STC-25",
        packaging: "Carton - 200 Pcs",
        price: "₹120/-",
        image: "../IMG/Products/marble-blade.jpg",
        badge: ""
    },

    {
        id: "STC-25-5X9T",
        name: 'Marble Blade 5x9 T',
        category: "Blades",
        description: 'Marble Blade 5x9 T',
        Model: "STC-25",
        packaging: "Carton - 200 Pcs",
        price: "₹220/-",
        image: "../IMG/Products/marble-blade.jpg",
        badge: ""
    },

    {
        id: "STC-25-6X12T",
        name: 'Marble Blade 6x12 T',
        category: "Blades",
        description: 'Marble Blade 6x12 T',
        Model: "STC-25",
        packaging: "Carton - 100 Pcs",
        price: "₹264/-",
        image: "../IMG/Products/marble-blade.jpg",
        badge: ""
    },

    {
        id: "STC-26-4X9T",
        name: 'Granite Hot Press Blade 4x9 T',
        category: "Blades",
        description: 'Granite Hot Press Blade 4x9 T',
        Model: "STC-26",
        packaging: "Carton - 200 Pcs",
        price: "₹144/-",
        image: "../IMG/Products/granite-hot-press-blade.jpg",
        badge: ""
    },

    {
        id: "STC-26-5",
        name: 'Granite Hot Press Blade 5"',
        category: "Blades",
        description: 'Granite Hot Press Blade 5"',
        Model: "STC-26",
        packaging: "Carton - 200 Pcs",
        price: "₹198/-",
        image: "../IMG/Products/granite-hot-press-blade.jpg",
        badge: ""
    },

    {
        id: "STC-26-6",
        name: 'Granite Hot Press Blade 6"',
        category: "Blades",
        description: 'Granite Hot Press Blade 6"',
        Model: "STC-26",
        packaging: "Carton - 100 Pcs",
        price: "₹310/-",
        image: "../IMG/Products/granite-hot-press-blade.jpg",
        badge: ""
    },

    {
        id: "STC-27",
        name: 'Super Thin Turbo 4" (110mm)',
        category: "Blades",
        description: 'Super Thin Turbo 4" (110mm)',
        Model: "STC-27",
        packaging: "Carton - 200 Pcs",
        price: "₹140/-",
        image: "../IMG/Products/super-thin-turbo.jpg",
        badge: ""
    },


    /* =====================================================
       HAND TOOLS
    ===================================================== */

    {
        id: "STC-28-4",
        name: 'Screw Driver Green 2in1 4"',
        category: "Hand Tools",
        description: 'Screw Driver Green 2in1 4"',
        Model: "STC-28",
        packaging: "Carton - 240 Pcs",
        price: "₹56/-",
        image: "../IMG/Products/screwdriver-green.jpg",
        badge: ""
    },

    {
        id: "STC-28-6",
        name: 'Screw Driver Green 2in1 6"',
        category: "Hand Tools",
        description: 'Screw Driver Green 2in1 6"',
        Model: "STC-28",
        packaging: "Carton - 240 Pcs",
        price: "₹60/-",
        image: "../IMG/Products/screwdriver-green.jpg",
        badge: ""
    },

    {
        id: "STC-28-8",
        name: 'Screw Driver Green 2in1 8"',
        category: "Hand Tools",
        description: 'Screw Driver Green 2in1 8"',
        Model: "STC-28",
        packaging: "Carton - 240 Pcs",
        price: "₹64/-",
        image: "../IMG/Products/screwdriver-green.jpg",
        badge: ""
    },

    {
        id: "STC-28-10",
        name: 'Screw Driver Green 2in1 10"',
        category: "Hand Tools",
        description: 'Screw Driver Green 2in1 10"',
        Model: "STC-28",
        packaging: "Carton - 240 Pcs",
        price: "₹70/-",
        image: "../IMG/Products/screwdriver-green.jpg",
        badge: ""
    },

    {
        id: "STC-28-12",
        name: 'Screw Driver Green 2in1 12"',
        category: "Hand Tools",
        description: 'Screw Driver Green 2in1 12"',
        Model: "STC-28",
        packaging: "Carton - 240 Pcs",
        price: "₹84/-",
        image: "../IMG/Products/screwdriver-green.jpg",
        badge: ""
    },

    {
        id: "STC-29-4",
        name: 'Screw Driver Professional 2in1 4"',
        category: "Hand Tools",
        description: 'Screw Driver Professional 2in1 4"',
        Model: "STC-29",
        packaging: "Carton - 240 Pcs",
        price: "₹68/-",
        image: "../IMG/Products/screwdriver-professional.jpg",
        badge: ""
    },

    {
        id: "STC-29-6",
        name: 'Screw Driver Professional 2in1 6"',
        category: "Hand Tools",
        description: 'Screw Driver Professional 2in1 6"',
        Model: "STC-29",
        packaging: "Carton - 240 Pcs",
        price: "₹76/-",
        image: "../IMG/Products/screwdriver-professional.jpg",
        badge: ""
    },

    {
        id: "STC-29-8",
        name: 'Screw Driver Professional 2in1 8"',
        category: "Hand Tools",
        description: 'Screw Driver Professional 2in1 8"',
        Model: "STC-29",
        packaging: "Carton - 240 Pcs",
        price: "₹84/-",
        image: "../IMG/Products/screwdriver-professional.jpg",
        badge: ""
    },

    {
        id: "STC-29-10",
        name: 'Screw Driver Professional 2in1 10"',
        category: "Hand Tools",
        description: 'Screw Driver Professional 2in1 10"',
        Model: "STC-29",
        packaging: "Carton - 240 Pcs",
        price: "₹90/-",
        image: "../IMG/Products/screwdriver-professional.jpg",
        badge: ""
    },

    {
        id: "STC-29-12",
        name: 'Screw Driver Professional 2in1 12"',
        category: "Hand Tools",
        description: 'Screw Driver Professional 2in1 12"',
        Model: "STC-29",
        packaging: "Carton - 240 Pcs",
        price: "₹100/-",
        image: "../IMG/Products/screwdriver-professional.jpg",
        badge: ""
    },

    {
        id: "STC-30",
        name: "Combination Plier 808",
        category: "Hand Tools",
        description: "Combination Plier 808",
        Model: "STC-30",
        packaging: "Carton - 150 Pcs",
        price: "₹96/-",
        image: "../IMG/Products/combination-plier-808.jpg",
        badge: ""
    },

    {
        id: "STC-31",
        name: 'Combination Plier 8" PRO',
        category: "Hand Tools",
        description: 'Combination Plier 8" PRO',
        Model: "STC-31",
        packaging: "Carton - 120 Pcs",
        price: "₹190/-",
        image: "../IMG/Products/combination-plier-pro.jpg",
        badge: "POPULAR"
    },

    {
        id: "STC-32",
        name: "Yellow Tester",
        category: "Hand Tools",
        description: "Yellow Tester",
        Model: "STC-32",
        packaging: "Carton - 400 Pcs",
        price: "₹28/-",
        image: "../IMG/Products/yellow-tester.jpg",
        badge: ""
    },

    {
        id: "STC-33",
        name: "Wire Stripper (150B)",
        category: "Hand Tools",
        description: "Wire Stripper (150B)",
        Model: "STC-33",
        packaging: "Carton - 600 Pcs",
        price: "₹40/-",
        image: "../IMG/Products/wire-stripper.jpg",
        badge: ""
    },

    {
        id: "STC-34-1",
        name: 'Hacksaw Blade Y/B 1" Double',
        category: "Hand Tools",
        description: 'Hacksaw Blade Y/B 1" Double',
        Model: "STC-34",
        packaging: "Carton - 40 Pkt.",
        price: "₹560/-",
        image: "../IMG/Products/hacksaw-blade.jpg",
        badge: ""
    },

    {
        id: "STC-34-2",
        name: 'Hacksaw Blade Y/B 1/2" Single',
        category: "Hand Tools",
        description: 'Hacksaw Blade Y/B 1/2" Single',
        Model: "STC-34",
        packaging: "Carton - 40 Pkt.",
        price: "₹560/-",
        image: "../IMG/Products/hacksaw-blade.jpg",
        badge: ""
    },

    {
        id: "STC-34-3",
        name: "Hacksaw Blade Y/B Double (Iron & Wood)",
        category: "Hand Tools",
        description: "Hacksaw Blade Y/B Double (Iron & Wood)",
        Model: "STC-34",
        packaging: "Carton - 40 Pkt.",
        price: "₹660/-",
        image: "../IMG/Products/hacksaw-blade.jpg",
        badge: ""
    },

    {
        id: "STC-35-LOW",
        name: "Hacksaw Frame Low",
        category: "Hand Tools",
        description: "Hacksaw Frame Low",
        Model: "STC-35",
        packaging: "Carton - 10 Dzn.",
        price: "₹1,300/-",
        image: "../IMG/Products/hacksaw-frame.jpg",
        badge: ""
    },

    {
        id: "STC-35-MEDIUM",
        name: "Hacksaw Frame Medium",
        category: "Hand Tools",
        description: "Hacksaw Frame Medium",
        Model: "STC-35",
        packaging: "Carton - 10 Dzn.",
        price: "₹1,500/-",
        image: "../IMG/Products/hacksaw-frame.jpg",
        badge: ""
    },

    {
        id: "STC-35-HEAVY",
        name: "Hacksaw Frame Heavy",
        category: "Hand Tools",
        description: "Hacksaw Frame Heavy",
        Model: "STC-35",
        packaging: "Carton - 10 Dzn.",
        price: "₹1,800/-",
        image: "../IMG/Products/hacksaw-frame.jpg",
        badge: ""
    },

    {
        id: "STC-36",
        name: "Silicon Gun",
        category: "Hand Tools",
        description: "Silicon Gun",
        Model: "STC-36",
        packaging: "Carton - 50 Pcs",
        price: "₹192/-",
        image: "../IMG/Products/silicon-gun.jpg",
        badge: ""
    },

    {
        id: "STC-37",
        name: 'Irani Cutter 10"',
        category: "Hand Tools",
        description: 'Irani Cutter 10"',
        Model: "STC-37",
        packaging: "Carton - 150 Pcs",
        price: "₹180/-",
        image: "../IMG/Products/irani-cutter.jpg",
        badge: ""
    },

    {
        id: "STC-38",
        name: "Tin Snip",
        category: "Hand Tools",
        description: "Tin Snip",
        Model: "STC-38",
        packaging: "Carton - 60 Pcs",
        price: "₹360/-",
        image: "../IMG/Products/tin-snip.jpg",
        badge: ""
    },

    {
        id: "STC-39-16",
        name: 'Hand Saw 16"',
        category: "Hand Tools",
        description: 'Hand Saw 16"',
        Model: "STC-39",
        packaging: "Carton - 100 Pcs",
        price: "₹190/-",
        image: "../IMG/Products/hand-saw.jpg",
        badge: ""
    },

    {
        id: "STC-39-18",
        name: 'Hand Saw 18"',
        category: "Hand Tools",
        description: 'Hand Saw 18"',
        Model: "STC-39",
        packaging: "Carton - 100 Pcs",
        price: "₹210/-",
        image: "../IMG/Products/hand-saw.jpg",
        badge: ""
    },

    {
        id: "STC-39-20",
        name: 'Hand Saw 20"',
        category: "Hand Tools",
        description: 'Hand Saw 20"',
        Model: "STC-39",
        packaging: "Carton - 100 Pcs",
        price: "₹230/-",
        image: "../IMG/Products/hand-saw.jpg",
        badge: ""
    },

    {
        id: "STC-39-24",
        name: 'Hand Saw 24"',
        category: "Hand Tools",
        description: 'Hand Saw 24"',
        Model: "STC-39",
        packaging: "Carton - 100 Pcs",
        price: "₹260/-",
        image: "../IMG/Products/hand-saw.jpg",
        badge: ""
    },

    {
        id: "STC-40",
        name: "PVC Pipe Cutter",
        category: "Hand Tools",
        description: "PVC Pipe Cutter",
        Model: "STC-40",
        packaging: "Carton - 50 Pcs",
        price: "₹270/-",
        image: "../IMG/Products/pvc-pipe-cutter.jpg",
        badge: ""
    },

    {
        id: "STC-41-1",
        name: 'Wooden Chisel 1"',
        category: "Hand Tools",
        description: 'Wooden Chisel 1"',
        Model: "STC-41",
        packaging: "Carton - 72 Pcs",
        price: "₹250/-",
        image: "../IMG/Products/wooden-chisel.jpg",
        badge: ""
    },

    {
        id: "STC-41-HALF",
        name: 'Wooden Chisel 1/2"',
        category: "Hand Tools",
        description: 'Wooden Chisel 1/2"',
        Model: "STC-41",
        packaging: "Carton - 72 Pcs",
        price: "₹220/-",
        image: "../IMG/Products/wooden-chisel.jpg",
        badge: ""
    },

    {
        id: "STC-41-THREE",
        name: 'Wooden Chisel 3/4"',
        category: "Hand Tools",
        description: 'Wooden Chisel 3/4"',
        Model: "STC-41",
        packaging: "Carton - 72 Pcs",
        price: "₹230/-",
        image: "../IMG/Products/wooden-chisel.jpg",
        badge: ""
    },

    {
        id: "STC-42",
        name: "Sunmica Cutter",
        category: "Hand Tools",
        description: "Sunmica Cutter",
        Model: "STC-42",
        packaging: "Carton - 800 Pcs",
        price: "₹22/-",
        image: "../IMG/Products/sunmica-cutter.jpg",
        badge: ""
    },

    {
        id: "STC-43",
        name: "Water Pump Plier",
        category: "Hand Tools",
        description: "Water Pump Plier",
        Model: "STC-43",
        packaging: "Carton - 90 Pcs",
        price: "₹220/-",
        image: "../IMG/Products/water-pump-plier.jpg",
        badge: ""
    },


    /* =====================================================
       OTHER PRODUCTS / SPARE PARTS
    ===================================================== */

    {
        id: "STC-44-DW801",
        name: "Armature DW-801",
        category: "Other Products",
        description: "Armature DW-801",
        Model: "STC-44",
        packaging: "Carton - 50 Pcs",
        price: "₹480/-",
        image: "../IMG/Products/armature.jpg",
        badge: ""
    },

    {
        id: "STC-44-6-100",
        name: "Armature 6-100",
        category: "Other Products",
        description: "Armature 6-100",
        Model: "STC-44",
        packaging: "Carton - 50 Pcs",
        price: "₹440/-",
        image: "../IMG/Products/armature.jpg",
        badge: ""
    },

    {
        id: "STC-44-CM4SA",
        name: "Armature CM4-SA",
        category: "Other Products",
        description: "Armature CM4-SA",
        Model: "STC-44",
        packaging: "Carton - 50 Pcs",
        price: "₹640/-",
        image: "../IMG/Products/armature.jpg",
        badge: ""
    },

    {
        id: "STC-45",
        name: "AB Washer",
        category: "Other Products",
        description: "AB Washer",
        Model: "STC-45",
        packaging: "Carton - 200 Pcs",
        price: "₹40/-",
        image: "../IMG/Products/ab-washer.jpg",
        badge: ""
    },

    {
        id: "STC-46-801",
        name: "Carbon Brush 801",
        category: "Other Products",
        description: "Carbon Brush 801",
        Model: "STC-46",
        packaging: "Carton - 1000 Pcs",
        price: "₹16/-",
        image: "../IMG/Products/carbon-brush.jpg",
        badge: ""
    },

    {
        id: "STC-46-CM4",
        name: "Carbon Brush CM-4",
        category: "Other Products",
        description: "Carbon Brush CM-4",
        Model: "STC-46",
        packaging: "Carton - 1000 Pcs",
        price: "₹24/-",
        image: "../IMG/Products/carbon-brush.jpg",
        badge: ""
    },

    {
        id: "STC-46-LG355",
        name: "Carbon Brush LG-355",
        category: "Other Products",
        description: "Carbon Brush LG-355",
        Model: "STC-46",
        packaging: "Carton - 1000 Pcs",
        price: "₹28/-",
        image: "../IMG/Products/carbon-brush.jpg",
        badge: ""
    },

    {
        id: "STC-47",
        name: "Pruning Saw 270mm",
        category: "Other Products",
        description: "Pruning Saw (270mm)",
        Model: "STC-47",
        packaging: "Carton - 150 Pcs",
        price: "₹80/-",
        image: "../IMG/Products/pruning-saw.jpg",
        badge: ""
    },

    {
        id: "STC-48",
        name: 'Spirit Level - Silver 12"',
        category: "Other Products",
        description: 'Spirit Level - Silver 12"',
        Model: "STC-48",
        packaging: "Carton - 60 Pcs",
        price: "₹130/-",
        image: "../IMG/Products/spirit-level-silver.jpg",
        badge: ""
    },

    {
        id: "STC-49",
        name: 'Spirit Level - PRO Aluminium 12"',
        category: "Other Products",
        description: 'Spirit Level - PRO Aluminium 12"',
        Model: "STC-49",
        packaging: "Carton - 60 Pcs",
        price: "₹340/-",
        image: "../IMG/Products/spirit-level-pro.jpg",
        badge: "PREMIUM"
    },

    {
        id: "STC-50",
        name: 'Spirit Level - PVC 12"',
        category: "Other Products",
        description: 'Spirit Level - PVC 12"',
        Model: "STC-50",
        packaging: "Carton - 120 Pcs",
        price: "₹130/-",
        image: "../IMG/Products/spirit-level-pvc.jpg",
        badge: ""
    }

];


/* =========================================================
   CURRENT CATEGORY
========================================================= */

let currentCategory = "All";


/* =========================================================
   CURRENT SEARCH
========================================================= */

let currentSearch = "";


/* =========================================================
   CURRENT SORT
========================================================= */

let currentSort = "default";


/* =========================================================
   WISHLIST
========================================================= */

let wishlist = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);


/* =========================================================
   AUTO CATEGORY FROM PAGE
========================================================= */

(function setCategoryFromPage() {

    const page = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    const pageCategories = {

        "handtools.html": "Hand Tools",

        "powertools.html": "Power Tools",

        "abrasive.html": "Abrasives",

        "blades.html": "Blades",

        "hardware.html": "Other Products",

        "spareparts.html": "Other Products"

    };

    if (pageCategories[page]) {

        currentCategory = pageCategories[page];

    }

})();


/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveWishlist() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(wishlist)
    );

}


/* =========================================================
   IMAGE FALLBACK
========================================================= */

function imageError(image) {

    image.style.display = "none";

    const placeholder =
        image.parentElement.querySelector(
            ".image-placeholder"
        );

    if (placeholder) {

        placeholder.style.display = "block";

    }

}


/* =========================================================
   GET FILTERED PRODUCTS
========================================================= */

function getFilteredProducts() {

    let list = [...products];


    /* CATEGORY */

    if (
        currentCategory &&
        currentCategory.trim().toLowerCase() !== "all"
    ) {

        const selectedCategory =
            currentCategory.trim().toLowerCase();

        list = list.filter(product => {

            return (
                product.category &&
                product.category
                    .trim()
                    .toLowerCase() ===
                selectedCategory
            );

        });

    }


    /* SEARCH */

    if (currentSearch !== "") {

        const query =
            currentSearch
                .toLowerCase()
                .trim();

        list = list.filter(product => {

            return (

                product.name
                    .toLowerCase()
                    .includes(query)

                ||

                product.Model
                    .toLowerCase()
                    .includes(query)

                ||

                product.description
                    .toLowerCase()
                    .includes(query)

                ||

                product.packaging
                    .toLowerCase()
                    .includes(query)

                ||

                product.price
                    .toLowerCase()
                    .includes(query)

                ||

                product.category
                    .toLowerCase()
                    .includes(query)

            );

        });

    }


    /* SORT */

    if (currentSort === "az") {

        list.sort(
            (a, b) =>
                a.name.localeCompare(b.name)
        );

    }

    if (currentSort === "za") {

        list.sort(
            (a, b) =>
                b.name.localeCompare(a.name)
        );

    }


    return list;

}


/* =========================================================
   RENDER PRODUCTS
========================================================= */

function renderProducts() {

    const grid =
        document.getElementById(
            "productsGrid"
        );

    if (!grid) {

        console.error(
            "productsGrid not found"
        );

        return;

    }


    const list =
        getFilteredProducts();


    grid.innerHTML = "";


    /* NO PRODUCTS */

    if (list.length === 0) {

        grid.innerHTML = `

            <div class="no-products">

                <i class="fa-solid fa-box-open"></i>

                <h3>
                    No Products Found
                </h3>

                <p>
                    No products available
                    in this category.
                </p>

            </div>

        `;

        updateStats();

        updateResultText(0);

        return;

    }


    /* PRODUCTS */

    list.forEach(product => {

        const selected =
            wishlist.find(
                item =>
                    item.id === product.id
            );


        const quantity =
            selected
                ? selected.quantity
                : 1;


        const card =
            document.createElement("article");


        card.className =
            "product-card";


        card.dataset.id =
            product.id;


        card.innerHTML = `

            <div class="product-image">

                ${
                    product.badge
                    ?
                    `
                    <span class="product-badge">
                        ${product.badge}
                    </span>
                    `
                    :
                    ""
                }


                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="imageError(this)"
                >


                <i
                    class="fa-solid fa-screwdriver-wrench image-placeholder"
                    style="display:none">
                </i>


                <button
                    type="button"
                    class="heart-btn ${
                        selected ? "active" : ""
                    }"
                    data-id="${product.id}">

                    <i class="${
                        selected
                        ? "fa-solid"
                        : "fa-regular"
                    } fa-heart"></i>

                </button>

            </div>


            <div class="product-content">

                <span class="product-category">
                    ${product.category}
                </span>


                <h3 class="product-name">
                    ${product.name}
                </h3>


                <p class="product-description">
                    ${product.description}
                </p>


                <div class="product-meta">

                    <div class="meta-row">

                        <span>
                            <i class="fa-solid fa-barcode"></i>
                            Model Number
                        </span>

                        <strong>
                            ${product.Model}
                        </strong>

                    </div>


                    <div class="meta-row">

                        <span>
                            <i class="fa-solid fa-box"></i>
                            Packaging
                        </span>

                        <strong>
                            ${product.packaging}
                        </strong>

                    </div>


                    <div class="meta-row">

                        <span>
                            <i class="fa-solid fa-indian-rupee-sign"></i>
                            Price
                        </span>

                        <strong class="product-price">
                            ${product.price}
                        </strong>

                    </div>

                </div>


                <div class="product-actions">

                    <label class="quantity-label">
                        Required Quantity
                    </label>


                    <div class="quantity-box">

                        <button
                            type="button"
                            class="minus"
                            data-id="${product.id}">
                            −
                        </button>


                        <input
                            type="number"
                            min="1"
                            value="${quantity}"
                            class="quantity-input"
                            data-id="${product.id}"
                        >


                        <button
                            type="button"
                            class="plus"
                            data-id="${product.id}">
                            +
                        </button>

                    </div>


                    <button
                        type="button"
                        class="add-wishlist"
                        data-id="${product.id}">

                        <i class="fa-regular fa-heart"></i>

                        ${
                            selected
                            ?
                            "UPDATE WISHLIST"
                            :
                            "ADD TO WISHLIST"
                        }

                    </button>

                </div>

            </div>

        `;


        grid.appendChild(card);

    });


    updateStats();

    updateResultText(list.length);

}


/* =========================================================
   RESULT TEXT
========================================================= */

function updateResultText(count) {

    const result =
        document.getElementById(
            "resultText"
        );

    if (!result) return;


    if (
        currentCategory !== "All"
    ) {

        result.textContent =
            `Showing ${count} ${currentCategory} products`;

    } else {

        result.textContent =
            `Showing ${count} products`;

    }

}


/* =========================================================
   FILTER CATEGORY
========================================================= */

function filterByCategory(category) {

    currentCategory =
        category;

    currentSearch = "";


    const search =
        document.getElementById(
            "productSearch"
        );

    if (search) {

        search.value = "";

    }


    renderProducts();

    updateCategoryActive(category);

}


/* =========================================================
   CATEGORY ACTIVE
========================================================= */

function updateCategoryActive(category) {

    document
        .querySelectorAll(
            "[data-category]"
        )
        .forEach(element => {

            const value =
                element.dataset.category;

            if (!value) return;


            if (
                value.trim().toLowerCase() ===
                category.trim().toLowerCase()
            ) {

                element.classList.add("active");

            } else {

                element.classList.remove("active");

            }

        });

}


/* =========================================================
   CATEGORY CLICK SYSTEM
========================================================= */

function setupCategoryClicks() {

    document.addEventListener(
        "click",
        function(event) {

            const categoryElement =
                event.target.closest(
                    "[data-category]"
                );


            if (!categoryElement) {

                return;

            }


            if (
                categoryElement.closest(
                    ".product-card"
                )
            ) {

                return;

            }


            const category =
                categoryElement.dataset.category;


            if (!category) {

                return;

            }


            event.preventDefault();


            currentCategory =
                category.trim().toLowerCase() === "all"
                ? "All"
                : category;


            currentSearch = "";


            const search =
                document.getElementById(
                    "productSearch"
                );


            if (search) {

                search.value = "";

            }


            renderProducts();

            updateCategoryActive(
                currentCategory
            );

        }
    );

}


/* =========================================================
   SEARCH
========================================================= */

function searchProducts() {

    const input =
        document.getElementById(
            "productSearch"
        );


    if (!input) return;


    currentSearch =
        input.value
            .toLowerCase()
            .trim();


    renderProducts();

}


/* =========================================================
   SORT
========================================================= */

function sortProducts() {

    const select =
        document.getElementById(
            "sortProducts"
        );


    if (!select) return;


    currentSort =
        select.value;


    renderProducts();

}


/* =========================================================
   ADD / UPDATE WISHLIST
========================================================= */

function addToWishlist(id, quantity) {

    const product =
        products.find(
            item =>
                item.id === id
        );


    if (!product) return;


    quantity =
        Math.max(
            1,
            parseInt(quantity) || 1
        );


    const existing =
        wishlist.find(
            item =>
                item.id === id
        );


    if (existing) {

        existing.quantity =
            quantity;


        showToast(
            "Wishlist quantity updated"
        );

    } else {

        wishlist.push({

            ...product,

            quantity: quantity

        });


        showToast(
            product.name +
            " added to wishlist"
        );

    }


    saveWishlist();

    renderProducts();

    renderWishlist();

}


/* =========================================================
   REMOVE WISHLIST
========================================================= */

function removeFromWishlist(id) {

    wishlist =
        wishlist.filter(
            item =>
                item.id !== id
        );


    saveWishlist();

    renderProducts();

    renderWishlist();

}


/* =========================================================
   RENDER WISHLIST
========================================================= */

function renderWishlist() {

    const container =
        document.getElementById(
            "wishlistItems"
        );


    if (!container) return;


    if (wishlist.length === 0) {

        container.innerHTML = `

            <div class="empty-wishlist">

                <i class="fa-regular fa-heart"></i>

                <h3>
                    Your wishlist is empty
                </h3>

                <p>
                    Add products from the catalogue
                    to create your enquiry.
                </p>

            </div>

        `;


        updateStats();

        return;

    }


    container.innerHTML = "";


    wishlist.forEach(product => {

        const item =
            document.createElement("div");


        item.className =
            "wishlist-item";


        item.innerHTML = `

            <div class="wishlist-thumb">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.style.display='none'"
                >

            </div>


            <div class="wishlist-details">

                <h4>
                    ${product.name}
                </h4>

                <p>

                    MODEL:
                    ${product.Model}

                    <br>

                    Qty:
                    ${product.quantity}

                    <br>

                    Packaging:
                    ${product.packaging}

                    <br>

                    Price:
                    ${product.price}

                    <br>

                    Category:
                    ${product.category}

                </p>

            </div>


            <button
                type="button"
                class="remove-item"
                data-id="${product.id}">

                <i class="fa-solid fa-trash"></i>

            </button>

        `;


        container.appendChild(item);

    });


    updateStats();

}


/* =========================================================
   STATS
========================================================= */

function updateStats() {

    const count =
        wishlist.reduce(
            (sum, item) =>
                sum +
                Number(item.quantity),
            0
        );


    const wishlistCount =
        document.getElementById(
            "wishlistCount"
        );


    if (wishlistCount) {

        wishlistCount.textContent =
            count;

    }


    const wishlistTotal =
        document.getElementById(
            "wishlistTotal"
        );


    if (wishlistTotal) {

        wishlistTotal.textContent =
            count;

    }


    const productTotal =
        document.getElementById(
            "productTotal"
        );


    if (productTotal) {

        productTotal.textContent =
            products.length;

    }

}


/* =========================================================
   WHATSAPP MESSAGE
========================================================= */

function createWhatsAppMessage() {

    if (wishlist.length === 0) {

        return `
Hello Singh Trading Company,

I would like to make a product enquiry.

Please contact me regarding your products.

Thank you.
`;

    }


    let message = `
Hello Singh Trading Company,

I would like to enquire about the following products:

`;


    wishlist.forEach(
        (product, index) => {

            message += `
${index + 1}. ${product.name}
Category: ${product.category}
Model: ${product.Model}
Price: ${product.price}
Packaging: ${product.packaging}
Quantity Required: ${product.quantity}

`;

        }
    );


    message += `
Please share:

• Availability
• Best price
• Packaging details
• Delivery details
• Quotation

Thank you.
`;


    return message;

}


/* =========================================================
   SEND WHATSAPP
========================================================= */

function sendWhatsApp() {

    const message =
        createWhatsAppMessage();


    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);


    window.open(
        url,
        "_blank"
    );

}


/* =========================================================
   SEND EMAIL
========================================================= */

function sendEmail() {

    const message =
        createWhatsAppMessage();


    const subject =
        "Product Enquiry - Singh Trading Company";


    window.location.href =
        "mailto:" +
        BUSINESS_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(message);

}


/* =========================================================
   TOAST
========================================================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    if (!toast) return;


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        function() {

            toast.classList.remove(
                "show"
            );

        },
        1800
    );

}


/* =========================================================
   OPEN WISHLIST
========================================================= */

function openWishlist() {

    const drawer =
        document.getElementById(
            "wishlistDrawer"
        );


    const overlay =
        document.getElementById(
            "wishlistOverlay"
        );


    const popup =
        document.getElementById(
            "emptyWishlistPopup"
        );


    /* EMPTY */

    if (
        wishlist.length === 0
    ) {

        if (popup) {

            popup.classList.add(
                "active"
            );

        }

        return;

    }


    /* CLOSE POPUP */

    if (popup) {

        popup.classList.remove(
            "active"
        );

    }


    /* DRAWER */

    if (drawer) {

        drawer.classList.add(
            "active"
        );

    }


    if (overlay) {

        overlay.classList.add(
            "active"
        );

    }


    renderWishlist();

}


/* =========================================================
   CLOSE WISHLIST
========================================================= */

function closeWishlist() {

    const drawer =
        document.getElementById(
            "wishlistDrawer"
        );


    const overlay =
        document.getElementById(
            "wishlistOverlay"
        );


    if (drawer) {

        drawer.classList.remove(
            "active"
        );

    }


    if (overlay) {

        overlay.classList.remove(
            "active"
        );

    }

}


/* =========================================================
   EMPTY WISHLIST POPUP
========================================================= */

function setupEmptyWishlistPopup() {

    const popup =
        document.getElementById(
            "emptyWishlistPopup"
        );


    const closeButton =
        document.getElementById(
            "closeEmptyPopup"
        );


    const browseButton =
        document.getElementById(
            "browseProducts"
        );


    /* CLOSE */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            function() {

                if (popup) {

                    popup.classList.remove(
                        "active"
                    );

                }

            }
        );

    }


    /* BROWSE */

    if (browseButton) {

        browseButton.addEventListener(
            "click",
            function() {

                if (popup) {

                    popup.classList.remove(
                        "active"
                    );

                }


                const grid =
                    document.getElementById(
                        "productsGrid"
                    );


                if (grid) {

                    grid.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    }


    /* OUTSIDE CLICK */

    if (popup) {

        popup.addEventListener(
            "click",
            function(event) {

                if (
                    event.target === popup
                ) {

                    popup.classList.remove(
                        "active"
                    );

                }

            }
        );

    }

}


/* =========================================================
   PRODUCT EVENTS
========================================================= */

function setupProductEvents() {

    document.addEventListener(
        "click",
        function(event) {


            /* HEART */

            const heart =
                event.target.closest(
                    ".heart-btn"
                );


            if (heart) {

                const id =
                    heart.dataset.id;


                const existing =
                    wishlist.find(
                        item =>
                            item.id === id
                    );


                if (existing) {

                    removeFromWishlist(id);

                    showToast(
                        "Removed from wishlist"
                    );

                } else {

                    addToWishlist(
                        id,
                        1
                    );

                }


                return;

            }


            /* ADD WISHLIST */

            const addButton =
                event.target.closest(
                    ".add-wishlist"
                );


            if (addButton) {

                const id =
                    addButton.dataset.id;


                const input =
                    document.querySelector(
                        `.quantity-input[data-id="${id}"]`
                    );


                if (input) {

                    addToWishlist(
                        id,
                        input.value
                    );

                }


                return;

            }


            /* PLUS */

            const plus =
                event.target.closest(
                    ".plus"
                );


            if (plus) {

                const id =
                    plus.dataset.id;


                const input =
                    document.querySelector(
                        `.quantity-input[data-id="${id}"]`
                    );


                if (input) {

                    input.value =
                        Number(input.value) + 1;

                }


                return;

            }


            /* MINUS */

            const minus =
                event.target.closest(
                    ".minus"
                );


            if (minus) {

                const id =
                    minus.dataset.id;


                const input =
                    document.querySelector(
                        `.quantity-input[data-id="${id}"]`
                    );


                if (input) {

                    input.value =
                        Math.max(
                            1,
                            Number(input.value) - 1
                        );

                }


                return;

            }


            /* REMOVE */

            const remove =
                event.target.closest(
                    ".remove-item"
                );


            if (remove) {

                removeFromWishlist(
                    remove.dataset.id
                );


                showToast(
                    "Product removed"
                );

            }

        }
    );

}


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {


        /* INITIAL */

        renderProducts();

        renderWishlist();


        /* CATEGORY */

        setupCategoryClicks();


        /* PRODUCTS */

        setupProductEvents();


        /* EMPTY POPUP */

        setupEmptyWishlistPopup();


        /* SEARCH */

        const search =
            document.getElementById(
                "productSearch"
            );


        if (search) {

            search.addEventListener(
                "input",
                searchProducts
            );

        }


        /* SORT */

        const sort =
            document.getElementById(
                "sortProducts"
            );


        if (sort) {

            sort.addEventListener(
                "change",
                sortProducts
            );

        }


        /* OPEN WISHLIST */

        const openWishlistButton =
            document.getElementById(
                "openWishlist"
            );


        if (openWishlistButton) {

            openWishlistButton.addEventListener(
                "click",
                openWishlist
            );

        }


        /* CLOSE WISHLIST */

        const closeWishlistButton =
            document.getElementById(
                "closeWishlist"
            );


        if (closeWishlistButton) {

            closeWishlistButton.addEventListener(
                "click",
                closeWishlist
            );

        }


        /* OVERLAY */

        const overlay =
            document.getElementById(
                "wishlistOverlay"
            );


        if (overlay) {

            overlay.addEventListener(
                "click",
                closeWishlist
            );

        }


        /* WHATSAPP */

        const whatsapp =
            document.getElementById(
                "sendWhatsApp"
            );


        if (whatsapp) {

            whatsapp.addEventListener(
                "click",
                sendWhatsApp
            );

        }


        /* EMAIL */

        const email =
            document.getElementById(
                "sendEmail"
            );


        if (email) {

            email.addEventListener(
                "click",
                sendEmail
            );

        }


        /* CLEAR WISHLIST */

        const clearWishlist =
            document.getElementById(
                "clearWishlist"
            );


        if (clearWishlist) {

            clearWishlist.addEventListener(
                "click",
                function() {

                    if (
                        wishlist.length === 0
                    ) {

                        return;

                    }


                    wishlist = [];


                    saveWishlist();


                    renderProducts();

                    renderWishlist();


                    showToast(
                        "Wishlist cleared"
                    );

                }
            );

        }


        /* ACTIVE CATEGORY */

        updateCategoryActive(
            currentCategory
        );


    }
);