// ============================================================
//  fieldMap.js — Opzioni statiche e FIELD_MAP per categoria
// ============================================================

// --- Auto ---

export const CAR_BRAND_OPTIONS = [
  "Abarth", "Acura", "Alfa Romeo", "Alpine", "Aston Martin", "Audi", "Bentley", "BMW",
  "BYD", "Cadillac", "Chevrolet", "Chrysler", "Citroen", "Cupra", "Dacia", "Daihatsu",
  "Dodge", "DR", "DS Automobiles", "Ferrari", "Fiat", "Ford", "Genesis", "Honda",
  "Hyundai", "Infiniti", "Isuzu", "Jaguar", "Jeep", "Kia", "Lamborghini", "Lancia",
  "Land Rover", "Lexus", "Lotus", "Lucid", "Maserati", "Mazda", "McLaren",
  "Mercedes-Benz", "MG", "Mini", "Mitsubishi", "Nissan", "Opel", "Peugeot",
  "Polestar", "Porsche", "RAM", "Renault", "Rivian", "Seat", "Skoda", "Smart",
  "SsangYong", "Subaru", "Suzuki", "Tesla", "Toyota", "Volkswagen", "Volvo"
];

export const CAR_MODEL_OPTIONS = [
  "500", "500L", "500X", "600", "Panda", "Punto", "Tipo", "Ypsilon", "Giulia",
  "Giulietta", "Stelvio", "Tonale", "A1", "A3", "A4", "A5", "A6", "Q2", "Q3",
  "Q5", "Q7", "Q8", "Serie 1", "Serie 2", "Serie 3", "Serie 4", "Serie 5", "X1",
  "X2", "X3", "X5", "C1", "C3", "C4", "C5 Aircross", "Duster", "Sandero",
  "Jogger", "Spring", "Clio", "Captur", "Megane", "Austral", "Twingo", "208",
  "308", "2008", "3008", "5008", "Fiesta", "Focus", "Puma", "Kuga", "Mustang",
  "Golf", "Polo", "T-Cross", "T-Roc", "Tiguan", "Passat", "ID.3", "ID.4",
  "Yaris", "Corolla", "C-HR", "RAV4", "Aygo X", "Prius", "Model 3", "Model Y",
  "Model S", "Model X", "i10", "i20", "i30", "Kona", "Tucson", "Sportage",
  "Picanto", "Ceed", "Niro", "Qashqai", "Juke", "Leaf", "Micra", "Astra",
  "Corsa", "Mokka", "Civic", "Jazz", "HR-V", "CR-V", "CX-3", "CX-5", "MX-5",
  "Swift", "Vitara", "Ignis", "Forester", "Impreza", "Outback", "XC40", "XC60",
  "XC90", "ForTwo", "ForFour"
];

export const CAR_MODELS_BY_BRAND = {
  "Abarth": ["500", "595", "695", "124 Spider"],
  "Acura": ["Integra", "MDX", "NSX", "RDX", "TLX"],
  "Alfa Romeo": ["Giulia", "Giulietta", "MiTo", "Stelvio", "Tonale"],
  "Alpine": ["A110"],
  "Aston Martin": ["DB11", "DB12", "DBX", "Vantage"],
  "Audi": ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "e-tron", "TT"],
  "Bentley": ["Bentayga", "Continental GT", "Flying Spur"],
  "BMW": ["Serie 1", "Serie 2", "Serie 3", "Serie 4", "Serie 5", "Serie 7", "X1", "X2", "X3", "X4", "X5", "X6", "i3", "i4", "iX"],
  "BYD": ["Atto 3", "Dolphin", "Han", "Seal", "Tang"],
  "Cadillac": ["CT4", "CT5", "Escalade", "Lyriq", "XT4"],
  "Chevrolet": ["Camaro", "Corvette", "Cruze", "Spark", "Trax"],
  "Chrysler": ["300C", "Pacifica", "Voyager"],
  "Citroen": ["C1", "C3", "C3 Aircross", "C4", "C5 Aircross", "Berlingo"],
  "Cupra": ["Born", "Formentor", "Leon", "Tavascan"],
  "Dacia": ["Duster", "Jogger", "Logan", "Sandero", "Spring"],
  "Daihatsu": ["Cuore", "Materia", "Sirion", "Terios"],
  "Dodge": ["Challenger", "Charger", "Durango", "Journey"],
  "DR": ["DR 3", "DR 4.0", "DR 5.0", "DR 6.0", "DR 7.0"],
  "DS Automobiles": ["DS 3", "DS 4", "DS 7", "DS 9"],
  "Ferrari": ["296 GTB", "812 Superfast", "Portofino", "Purosangue", "Roma", "SF90"],
  "Fiat": ["500", "500L", "500X", "600", "Bravo", "Panda", "Punto", "Tipo", "Uno"],
  "Ford": ["Fiesta", "Focus", "Kuga", "Mustang", "Puma", "Ranger", "Tourneo"],
  "Genesis": ["G70", "G80", "GV60", "GV70", "GV80"],
  "Honda": ["Civic", "CR-V", "e", "HR-V", "Jazz", "ZR-V"],
  "Hyundai": ["i10", "i20", "i30", "Ioniq 5", "Ioniq 6", "Kona", "Santa Fe", "Tucson"],
  "Infiniti": ["Q30", "Q50", "QX30", "QX50"],
  "Isuzu": ["D-Max", "MU-X"],
  "Jaguar": ["E-Pace", "F-Pace", "F-Type", "I-Pace", "XE", "XF"],
  "Jeep": ["Avenger", "Cherokee", "Compass", "Grand Cherokee", "Renegade", "Wrangler"],
  "Kia": ["Ceed", "EV3", "EV6", "Niro", "Picanto", "Rio", "Sportage", "Stonic"],
  "Lamborghini": ["Aventador", "Huracan", "Revuelto", "Urus"],
  "Lancia": ["Delta", "Thema", "Ypsilon"],
  "Land Rover": ["Defender", "Discovery", "Evoque", "Range Rover", "Range Rover Sport", "Velar"],
  "Lexus": ["ES", "LBX", "NX", "RX", "UX"],
  "Lotus": ["Eletre", "Elise", "Emira", "Evora"],
  "Lucid": ["Air", "Gravity"],
  "Maserati": ["Ghibli", "Grecale", "GranTurismo", "Levante", "Quattroporte"],
  "Mazda": ["2", "3", "6", "CX-3", "CX-30", "CX-5", "MX-5"],
  "McLaren": ["570S", "720S", "Artura", "GT"],
  "Mercedes-Benz": ["Classe A", "Classe B", "Classe C", "Classe E", "Classe G", "CLA", "GLA", "GLC", "GLE", "EQA", "EQB", "EQE"],
  "MG": ["EHS", "HS", "MG3", "MG4", "MG5", "ZS"],
  "Mini": ["Cabrio", "Clubman", "Cooper", "Countryman"],
  "Mitsubishi": ["ASX", "Eclipse Cross", "L200", "Outlander", "Space Star"],
  "Nissan": ["Ariya", "Juke", "Leaf", "Micra", "Qashqai", "X-Trail"],
  "Opel": ["Adam", "Astra", "Corsa", "Crossland", "Grandland", "Mokka"],
  "Peugeot": ["108", "208", "2008", "308", "3008", "408", "5008"],
  "Polestar": ["Polestar 2", "Polestar 3", "Polestar 4"],
  "Porsche": ["718", "911", "Cayenne", "Macan", "Panamera", "Taycan"],
  "RAM": ["1500", "2500", "3500"],
  "Renault": ["Austral", "Captur", "Clio", "Espace", "Megane", "Scenic", "Twingo", "Zoe"],
  "Rivian": ["R1S", "R1T"],
  "Seat": ["Arona", "Ateca", "Ibiza", "Leon", "Tarraco"],
  "Skoda": ["Fabia", "Kamiq", "Karoq", "Kodiaq", "Octavia", "Scala", "Superb"],
  "Smart": ["ForFour", "ForTwo", "Smart #1", "Smart #3"],
  "SsangYong": ["Korando", "Rexton", "Tivoli", "Torres"],
  "Subaru": ["BRZ", "Forester", "Impreza", "Outback", "XV"],
  "Suzuki": ["Ignis", "Jimny", "S-Cross", "Swift", "Vitara"],
  "Tesla": ["Model 3", "Model S", "Model X", "Model Y"],
  "Toyota": ["Aygo X", "C-HR", "Corolla", "Prius", "RAV4", "Yaris", "Yaris Cross"],
  "Volkswagen": ["Golf", "ID.3", "ID.4", "Passat", "Polo", "T-Cross", "T-Roc", "Tiguan", "Touran"],
  "Volvo": ["C40", "EX30", "EX90", "S60", "V60", "XC40", "XC60", "XC90"]
};

export const CAR_FUEL_OPTIONS = [
  "Benzina", "Benzina 95", "Benzina 98", "Diesel", "Diesel premium", "Diesel HVO",
  "Biodiesel", "GPL", "Metano", "Elettrica", "Ibrida benzina", "Ibrida diesel",
  "Mild hybrid", "Plug-in hybrid", "Idrogeno", "Etanolo E85"
];

export const CAR_CONSUMPTION_OPTIONS = [
  "3 l/100km", "4 l/100km", "5 l/100km", "6 l/100km", "7 l/100km", "8 l/100km",
  "10 kWh/100km", "12 kWh/100km", "15 kWh/100km", "18 kWh/100km", "20 kWh/100km"
];

// --- Moto ---

export const MOTO_BRAND_OPTIONS = [
  "Aprilia", "Benelli", "Beta", "Bimota", "BMW Motorrad", "CFMoto", "Ducati",
  "Fantic", "Harley-Davidson", "Honda", "Husqvarna", "Indian", "Kawasaki", "Keeway",
  "KTM", "Kymco", "Malaguti", "Moto Guzzi", "MV Agusta", "Piaggio", "Royal Enfield",
  "Suzuki", "Sym", "Triumph", "Vespa", "Yamaha", "Zero Motorcycles"
];

export const MOTO_MODEL_OPTIONS = [
  "RS 660", "Tuono 660", "Tuareg 660", "TRK 502", "Leoncino 500", "RR 125",
  "RR 300", "R 1250 GS", "R 1300 GS", "F 900 XR", "S 1000 RR", "Monster",
  "Panigale V2", "Panigale V4", "Multistrada V4", "Scrambler", "DesertX",
  "Caballero 500", "Sportster", "Street Bob", "Africa Twin", "CB500F", "CB650R",
  "CBR650R", "NC750X", "SH 125", "SH 150", "Forza 350", "Norden 901", "Z650",
  "Z900", "Ninja 400", "Ninja ZX-6R", "Versys 650", "Duke 125", "Duke 390",
  "Duke 790", "Adventure 390", "Super Adventure", "Agility 125", "People S",
  "V7", "V85 TT", "Brutale", "Dragster", "Beverly", "Medley", "Himalayan",
  "Meteor 350", "Classic 350", "GSX-S750", "V-Strom 650", "Burgman", "Symphony",
  "Bonneville", "Tiger 900", "Street Triple", "Trident 660", "Primavera", "GTS",
  "MT-07", "MT-09", "TMAX", "XMAX", "Tracer 7", "Tracer 9", "Tenere 700",
  "YZF-R125", "YZF-R7", "SR/F", "SR/S"
];

export const MOTO_MODELS_BY_BRAND = {
  "Aprilia": ["RS 125", "RS 660", "RSV4", "Tuareg 660", "Tuono 660"],
  "Benelli": ["Imperiale 400", "Leoncino 500", "TRK 502", "TRK 702"],
  "Beta": ["Alp 4.0", "RR 125", "RR 300", "Xtrainer"],
  "Bimota": ["KB4", "Tesi H2"],
  "BMW Motorrad": ["C 400 GT", "F 900 R", "F 900 XR", "R 1250 GS", "R 1300 GS", "S 1000 RR"],
  "CFMoto": ["300NK", "450MT", "650MT", "700CL-X", "800MT"],
  "Ducati": ["DesertX", "Diavel", "Monster", "Multistrada V4", "Panigale V2", "Panigale V4", "Scrambler"],
  "Fantic": ["Caballero 125", "Caballero 500", "XEF 250", "XMF 125"],
  "Harley-Davidson": ["Fat Boy", "Pan America", "Sportster", "Street Bob", "Street Glide"],
  "Honda": ["Africa Twin", "CB500F", "CB650R", "CBR650R", "Forza 350", "NC750X", "SH 125", "SH 150"],
  "Husqvarna": ["Norden 901", "Svartpilen 401", "Vitpilen 401"],
  "Indian": ["Chief", "FTR", "Scout", "Springfield"],
  "Kawasaki": ["Ninja 400", "Ninja ZX-6R", "Versys 650", "Z650", "Z900"],
  "Keeway": ["RKF 125", "Superlight 125", "V302C"],
  "KTM": ["Duke 125", "Duke 390", "Duke 790", "Adventure 390", "Super Adventure"],
  "Kymco": ["Agility 125", "AK 550", "Downtown", "People S", "Xciting"],
  "Malaguti": ["Dune 125", "Madison 300", "XSM 125"],
  "Moto Guzzi": ["California", "Stelvio", "V7", "V85 TT", "V100 Mandello"],
  "MV Agusta": ["Brutale", "Dragster", "F3", "Turismo Veloce"],
  "Piaggio": ["Beverly", "Liberty", "Medley", "MP3", "Zip"],
  "Royal Enfield": ["Classic 350", "Himalayan", "Interceptor 650", "Meteor 350"],
  "Suzuki": ["Burgman", "GSX-8S", "GSX-S750", "Hayabusa", "V-Strom 650"],
  "Sym": ["Cruisym", "Jet X", "Maxsym", "Symphony"],
  "Triumph": ["Bonneville", "Speed Triple", "Street Triple", "Tiger 900", "Trident 660"],
  "Vespa": ["GTS", "Primavera", "Sprint"],
  "Yamaha": ["MT-07", "MT-09", "Tenere 700", "TMAX", "Tracer 7", "Tracer 9", "XMAX", "YZF-R125", "YZF-R7"],
  "Zero Motorcycles": ["DS", "DSR/X", "FX", "SR/F", "SR/S"]
};

export const MOTO_FUEL_OPTIONS = [
  "Benzina", "Benzina 95", "Benzina 98", "Benzina 2T", "Benzina 4T", "Diesel",
  "Elettrica", "Ibrida"
];

export const MOTO_CONSUMPTION_OPTIONS = [
  "2 l/100km", "3 l/100km", "4 l/100km", "5 l/100km", "6 l/100km",
  "6 kWh/100km", "8 kWh/100km", "10 kWh/100km"
];

// --- Smartphone ---

export const PHONE_BRAND_OPTIONS = [
  "Apple", "Samsung", "Xiaomi", "Redmi", "Poco", "Huawei", "Honor", "Oppo",
  "OnePlus", "Realme", "Vivo", "Motorola", "Nokia", "Google", "Nothing", "Sony",
  "Asus", "Lenovo", "ZTE", "TCL", "Wiko", "Fairphone", "Blackview", "Doogee",
  "Ulefone"
];

export const PHONE_STORAGE_OPTIONS = ["32 GB", "64 GB", "128 GB", "256 GB", "512 GB", "1 TB", "2 TB"];
export const PHONE_RAM_OPTIONS = ["2 GB", "3 GB", "4 GB", "6 GB", "8 GB", "12 GB", "16 GB", "24 GB"];

export const PHONE_CPU_OPTIONS = [
  "Apple A13 Bionic", "Apple A14 Bionic", "Apple A15 Bionic", "Apple A16 Bionic",
  "Apple A17 Pro", "Apple A18", "Snapdragon 695", "Snapdragon 778G", "Snapdragon 8 Gen 1",
  "Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3", "Snapdragon 8 Elite", "Exynos 1380",
  "Exynos 1480", "Exynos 2400", "MediaTek Dimensity 7200", "MediaTek Dimensity 8300",
  "MediaTek Dimensity 9300", "Google Tensor G2", "Google Tensor G3", "Google Tensor G4"
];

export const PHONE_CPU_BY_BRAND = {
  "Apple": ["Apple A13 Bionic", "Apple A14 Bionic", "Apple A15 Bionic", "Apple A16 Bionic", "Apple A17 Pro", "Apple A18"],
  "Samsung": ["Exynos 1380", "Exynos 1480", "Exynos 2400", "Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3"],
  "Xiaomi": ["Snapdragon 778G", "Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3", "Snapdragon 8 Elite", "MediaTek Dimensity 8300"],
  "Redmi": ["Snapdragon 695", "MediaTek Dimensity 7200", "MediaTek Dimensity 8300"],
  "Poco": ["Snapdragon 778G", "Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3", "MediaTek Dimensity 8300"],
  "Huawei": ["Kirin", "Snapdragon 8 Gen 1"],
  "Honor": ["Snapdragon 778G", "Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3"],
  "Oppo": ["Snapdragon 695", "Snapdragon 778G", "Snapdragon 8 Gen 2", "MediaTek Dimensity 7200"],
  "OnePlus": ["Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3", "Snapdragon 8 Elite", "MediaTek Dimensity 9000"],
  "Realme": ["Snapdragon 695", "Snapdragon 778G", "MediaTek Dimensity 7200", "MediaTek Dimensity 8300"],
  "Vivo": ["Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3", "MediaTek Dimensity 9300"],
  "Motorola": ["Snapdragon 695", "Snapdragon 778G", "Snapdragon 8 Gen 2", "MediaTek Dimensity 7200"],
  "Nokia": ["Snapdragon 695", "MediaTek Helio"],
  "Google": ["Google Tensor G2", "Google Tensor G3", "Google Tensor G4"],
  "Nothing": ["Snapdragon 778G", "Snapdragon 8 Gen 1", "Snapdragon 8 Gen 2"],
  "Sony": ["Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3"],
  "Asus": ["Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3", "Snapdragon 8 Elite"],
  "Lenovo": ["Snapdragon 8 Gen 1", "Snapdragon 8 Gen 2"],
  "ZTE": ["Snapdragon 8 Gen 1", "Snapdragon 8 Gen 2", "Snapdragon 8 Gen 3"],
  "TCL": ["Snapdragon 695", "MediaTek Helio"],
  "Wiko": ["MediaTek Helio"],
  "Fairphone": ["Snapdragon 750G", "Qualcomm QCM6490"],
  "Blackview": ["MediaTek Dimensity 7200", "MediaTek Helio"],
  "Doogee": ["MediaTek Dimensity 7200", "MediaTek Helio"],
  "Ulefone": ["MediaTek Dimensity 7200", "MediaTek Helio"]
};

export const PHONE_CAMERA_OPTIONS = ["12 MP", "48 MP", "50 MP", "64 MP", "108 MP", "200 MP", "Doppia camera", "Tripla camera", "Quad camera"];
export const PHONE_BATTERY_OPTIONS = ["3000 mAh", "3500 mAh", "4000 mAh", "4500 mAh", "5000 mAh", "5500 mAh", "6000 mAh", "7000 mAh"];

// --- FIELD_MAP ---

export const FIELD_MAP = {
  cars: [
    { key: "brand",               label: "Marca",               options: CAR_BRAND_OPTIONS },
    { key: "model",               label: "Modello",             options: CAR_MODEL_OPTIONS, dependsOn: "brand", optionsByParent: CAR_MODELS_BY_BRAND },
    { key: "year",                label: "Anno",                type: "number" },
    { key: "km",                  label: "Km",                  type: "number" },
    { key: "fuelType",            label: "Carburante",          options: CAR_FUEL_OPTIONS },
    { key: "engineDisplacement",  label: "Cilindrata",          type: "number" },
    { key: "horsepower",          label: "Cavalli",             type: "number" },
    { key: "transmission",        label: "Cambio",              options: ["Manuale", "Automatico", "Semiautomatico"] },
    { key: "bodyType",            label: "Carrozzeria" },
    { key: "consumption",         label: "Consumo",             type: "number" }
  ],

  moto: [
    { key: "brand",               label: "Marca",               options: MOTO_BRAND_OPTIONS },
    { key: "model",               label: "Modello",             options: MOTO_MODEL_OPTIONS, dependsOn: "brand", optionsByParent: MOTO_MODELS_BY_BRAND },
    { key: "year",                label: "Anno",                type: "number" },
    { key: "km",                  label: "Km",                  type: "number" },
    { key: "fuelType",            label: "Carburante",          options: MOTO_FUEL_OPTIONS },
    { key: "engineDisplacement",  label: "Cilindrata",          type: "number" },
    { key: "horsepower",          label: "Cavalli",             type: "number" },
    { key: "transmission",        label: "Cambio",              options: ["Manuale", "Automatico", "Semiautomatico"] },
    { key: "bikeType",            label: "Tipo di moto" },
    { key: "consumption",         label: "Consumo",             type: "number" }
  ],

  pc: [
    { key: "brand",               label: "Marca" },
    { key: "model",               label: "Modello" },
    { key: "pcType",              label: "Tipo di PC",           options: ["Desktop", "Notebook", "Workstation", "Mini PC", "All-in-One"] },
    { key: "cpu",                 label: "CPU" },
    { key: "gpu",                 label: "GPU" },
    { key: "ram",                 label: "RAM (GB)",             type: "number" },
    { key: "storage",             label: "Storage (GB)",         type: "number" },
    { key: "storageType",         label: "Tipo di storage",      options: ["HDD", "SSD", "NVMe", "eMMC"] },
    { key: "screenSize",          label: "Dimensione schermo",   type: "number" },
    { key: "resolution",          label: "Risoluzione schermo",  placeholder: "Es. 1920x1080" },
    { key: "operatingSystem",     label: "Sistema operativo" },
    { key: "psu",                 label: "Alimentatore" }
  ],

  smartphone: [
    { key: "brand",               label: "Marca",               options: PHONE_BRAND_OPTIONS },
    { key: "model",               label: "Modello" },
    { key: "ram",                 label: "RAM (GB)",             type: "number" },
    { key: "storage",             label: "Storage (GB)",         type: "number" },
    { key: "screenSize",          label: "Dimensione schermo",   type: "number" },
    { key: "resolution",          label: "Risoluzione schermo",  placeholder: "Es. 1920x1080" },
    { key: "operatingSystem",     label: "Sistema operativo" },
    { key: "batteryCapacity",     label: "Batteria (mAh)",       type: "number" },
    { key: "mainCamera",          label: "Fotocamera principale" },
    { key: "frontCamera",         label: "Fotocamera frontale" },
    { key: "network",             label: "Rete",                options: ["4G", "5G"] }
  ]
};
