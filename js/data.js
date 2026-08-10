/* ==========================================================================
   CampPulse - Smart Camp Management Data Store
   ========================================================================== */

const initialCampData = {
  settings: {
    name: "CampPulse High Sierra Adventure Ops",
    location: "Pine Ridge Valley, Elevation 1,420m",
    currentWeather: "Clear", // "Clear", "Rainstorm", "Heatwave"
    weatherDetails: {
      temp: "24°C",
      humidity: "42%",
      wind: "12 km/h NW",
      uvIndex: 6,
      alertLevel: "Green"
    },
    sosActive: false,
    soundEnabled: true,
    currency: "$"
  },

  campers: [
    {
      id: "CMP-101",
      name: "Leo Vance",
      age: 12,
      gender: "Male",
      group: "Sunrisers",
      cabin: "Pine Lodge 01",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      allergies: ["Peanuts", "Bee Stings"],
      dietary: "Nut-Free",
      medicalAlert: "Needs EpiPen nearby at all times",
      emergencyContact: "Sarah Vance (Mother) - +1 (555) 234-5678",
      parentEmail: "sarah.vance@example.com",
      status: "Checked In",
      zone: "Lake & Boathouse",
      wristbandUid: "WB-9941-A",
      tuckShopBalance: 45.00,
      medications: [
        { name: "Antihistamine", dosage: "10mg daily", time: "08:00 AM", status: "Taken Today" }
      ]
    },
    {
      id: "CMP-102",
      name: "Maya Lin",
      age: 14,
      gender: "Female",
      group: "Mavericks",
      cabin: "Cedar Cabin 02",
      photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      allergies: ["Gluten", "Lactose"],
      dietary: "Gluten-Free & Dairy-Free",
      medicalAlert: "Mild Asthma - Carry inhaler",
      emergencyContact: "David Lin (Father) - +1 (555) 876-5432",
      parentEmail: "david.lin@example.com",
      status: "Checked In",
      zone: "Adventure & Climbing Wall",
      wristbandUid: "WB-9942-B",
      tuckShopBalance: 62.50,
      medications: [
        { name: "Ventolin Inhaler", dosage: "2 Puffs as needed", time: "As Needed", status: "Active" }
      ]
    },
    {
      id: "CMP-103",
      name: "Ethan Carter",
      age: 13,
      gender: "Male",
      group: "Trailblazers",
      cabin: "Falcon Nest 03",
      photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
      allergies: ["None"],
      dietary: "Standard",
      medicalAlert: "None",
      emergencyContact: "Elena Carter (Mother) - +1 (555) 345-6789",
      parentEmail: "elena.carter@example.com",
      status: "Checked In",
      zone: "Main Dining Hall",
      wristbandUid: "WB-9943-C",
      tuckShopBalance: 30.00,
      medications: []
    },
    {
      id: "CMP-104",
      name: "Sophia Rodriguez",
      age: 11,
      gender: "Female",
      group: "Sunrisers",
      cabin: "Pine Lodge 01",
      photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
      allergies: ["Shellfish"],
      dietary: "Vegetarian",
      medicalAlert: "Seasonal Allergies",
      emergencyContact: "Carlos Rodriguez (Father) - +1 (555) 456-7890",
      parentEmail: "carlos.r@example.com",
      status: "Checked In",
      zone: "Pine Ridge Cabins",
      wristbandUid: "WB-9944-D",
      tuckShopBalance: 88.00,
      medications: [
        { name: "Claritin", dosage: "5mg", time: "09:00 AM", status: "Taken Today" }
      ]
    },
    {
      id: "CMP-105",
      name: "Liam Washington",
      age: 15,
      gender: "Male",
      group: "Mavericks",
      cabin: "Cedar Cabin 02",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      allergies: ["Tree Nuts"],
      dietary: "Nut-Free",
      medicalAlert: "Previous Sprained Ankle - monitor heavy hiking",
      emergencyContact: "Marcus Washington (Father) - +1 (555) 567-8901",
      parentEmail: "marcus.w@example.com",
      status: "In Transit",
      zone: "Medical Center",
      wristbandUid: "WB-9945-E",
      tuckShopBalance: 15.00,
      medications: []
    },
    {
      id: "CMP-106",
      name: "Chloe Dupont",
      age: 12,
      gender: "Female",
      group: "Trailblazers",
      cabin: "Redwood Shelter 04",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
      allergies: ["None"],
      dietary: "Vegan",
      medicalAlert: "None",
      emergencyContact: "Claire Dupont (Mother) - +1 (555) 678-9012",
      parentEmail: "claire.dupont@example.com",
      status: "Checked In",
      zone: "Lake & Boathouse",
      wristbandUid: "WB-9946-F",
      tuckShopBalance: 52.00,
      medications: []
    }
  ],

  staff: [
    {
      id: "STF-201",
      name: "Captain Marcus Bell",
      role: "Camp Operations Director",
      certification: "Wilderness First Responder (WFR), CPR",
      zone: "Central Command",
      phone: "+1 (555) 011-2233",
      status: "On Duty"
    },
    {
      id: "STF-202",
      name: "Dr. Aris Thorne",
      role: "Head Medical Officer",
      certification: "MD, Emergency Medicine, Trauma Lead",
      zone: "Medical Center",
      phone: "+1 (555) 011-4455",
      status: "On Duty"
    },
    {
      id: "STF-203",
      name: "Jenna Sterling",
      role: "Aquatics Director",
      certification: "Water Safety Instructor, Lifeguard Lead",
      zone: "Lake & Boathouse",
      phone: "+1 (555) 011-6677",
      status: "On Duty"
    },
    {
      id: "STF-204",
      name: "Chef Raymond Chen",
      role: "Head Nutritionist & Chef",
      certification: "ServSafe Master, Dietary Allergy Specialist",
      zone: "Main Dining Hall",
      phone: "+1 (555) 011-8899",
      status: "On Duty"
    }
  ],

  zones: [
    {
      id: "Z-1",
      name: "Lake & Boathouse",
      type: "Water Activity",
      capacity: 35,
      occupancy: 14,
      staffCount: 3,
      status: "Active",
      icon: "fa-water",
      svgPath: { x: 50, y: 50, width: 220, height: 140 },
      color: "#06b6d4",
      weatherRisk: "High Wind / Rainstorm"
    },
    {
      id: "Z-2",
      name: "Adventure & Climbing Wall",
      type: "High Rope & Climbing",
      capacity: 25,
      occupancy: 18,
      staffCount: 4,
      status: "Active",
      icon: "fa-mountain",
      svgPath: { x: 300, y: 50, width: 200, height: 140 },
      color: "#a855f7",
      weatherRisk: "Rainstorm / Lightning"
    },
    {
      id: "Z-3",
      name: "Pine Ridge Cabins",
      type: "Residential Zone",
      capacity: 60,
      occupancy: 22,
      staffCount: 5,
      status: "Active",
      icon: "fa-campground",
      svgPath: { x: 50, y: 220, width: 220, height: 160 },
      color: "#10b981",
      weatherRisk: "None"
    },
    {
      id: "Z-4",
      name: "Main Dining Hall",
      type: "Dining & Indoor Crafts",
      capacity: 100,
      occupancy: 12,
      staffCount: 3,
      status: "Active",
      icon: "fa-utensils",
      svgPath: { x: 300, y: 220, width: 200, height: 160 },
      color: "#f59e0b",
      weatherRisk: "Indoor Safe Haven"
    },
    {
      id: "Z-5",
      name: "Medical Center",
      type: "First Aid & Wellness",
      capacity: 15,
      occupancy: 2,
      staffCount: 2,
      status: "Active",
      icon: "fa-kit-medical",
      svgPath: { x: 530, y: 50, width: 140, height: 140 },
      color: "#f43f5e",
      weatherRisk: "Emergency Shelter"
    },
    {
      id: "Z-6",
      name: "Campfire Circle & Arena",
      type: "Outdoor Gathering",
      capacity: 120,
      occupancy: 0,
      staffCount: 1,
      status: "Standby",
      icon: "fa-fire",
      svgPath: { x: 530, y: 220, width: 140, height: 160 },
      color: "#fb923c",
      weatherRisk: "Rainstorm / Lightning"
    }
  ],

  activities: [
    {
      id: "ACT-01",
      time: "09:00 AM - 10:30 AM",
      title: "Kayaking & Paddleboarding",
      group: "Sunrisers",
      location: "Lake & Boathouse",
      instructor: "Jenna Sterling",
      weatherRequirement: "Outdoor Clear",
      status: "Scheduled",
      backupTitle: "Indoor Water Safety & Knot Tying",
      backupLocation: "Main Dining Hall"
    },
    {
      id: "ACT-02",
      time: "10:45 AM - 12:15 PM",
      title: "High Ropes Challenge",
      group: "Mavericks",
      location: "Adventure & Climbing Wall",
      instructor: "Marcus Bell",
      weatherRequirement: "Outdoor Clear",
      status: "Scheduled",
      backupTitle: "Team Building & Strategy Simulator",
      backupLocation: "Main Dining Hall"
    },
    {
      id: "ACT-03",
      time: "12:30 PM - 01:30 PM",
      title: "Nutritional Power Lunch & Diet Check",
      group: "All Groups",
      location: "Main Dining Hall",
      instructor: "Chef Raymond Chen",
      weatherRequirement: "All Weather",
      status: "Scheduled",
      backupTitle: "N/A",
      backupLocation: "Main Dining Hall"
    },
    {
      id: "ACT-04",
      time: "02:00 PM - 03:30 PM",
      title: "Wilderness Navigation & Compass Trail",
      group: "Trailblazers",
      location: "Pine Ridge Cabins Forest Trail",
      instructor: "Dr. Aris Thorne",
      weatherRequirement: "Outdoor Clear",
      status: "Scheduled",
      backupTitle: "Topographical Map Reading & Radio Comms",
      backupLocation: "Pine Ridge Lodge"
    },
    {
      id: "ACT-05",
      time: "04:00 PM - 05:30 PM",
      title: "Archery Tournament",
      group: "Sunrisers & Mavericks",
      location: "Campfire Circle & Arena",
      instructor: "Jenna Sterling",
      weatherRequirement: "Outdoor Clear",
      status: "Scheduled",
      backupTitle: "Indoor VR Archery & Aim Workshop",
      backupLocation: "Main Dining Hall"
    }
  ],

  inventory: [
    { id: "INV-1", item: "Tandem Kayaks", category: "Water Gear", total: 16, available: 10, checkedOut: 6, minThreshold: 4, unit: "units" },
    { id: "INV-2", item: "Adjustable Life Vests", category: "Safety", total: 50, available: 32, checkedOut: 18, minThreshold: 10, unit: "pieces" },
    { id: "INV-3", item: "Climbing Helmets", category: "Safety", total: 30, available: 12, checkedOut: 18, minThreshold: 8, unit: "pieces" },
    { id: "INV-4", item: "EpiPen Auto-Injectors", category: "Medical", total: 12, available: 12, checkedOut: 0, minThreshold: 5, unit: "packs" },
    { id: "INV-5", item: "Walkie-Talkie Radios", category: "Comms", total: 20, available: 16, checkedOut: 4, minThreshold: 6, unit: "units" },
    { id: "INV-6", item: "Allergy-Safe Meal Rations", category: "Food Supply", total: 200, available: 145, checkedOut: 55, minThreshold: 40, unit: "meals" }
  ],

  medicalLogs: [
    { timestamp: "08:15 AM", camperName: "Leo Vance", detail: "Administered 10mg Antihistamine dosage by Nurse Sarah.", status: "Verified" },
    { timestamp: "09:40 AM", camperName: "Sophia Rodriguez", detail: "Applied ice pack to minor scratch on arm. Dismissed to activity.", status: "Resolved" },
    { timestamp: "11:20 AM", camperName: "Maya Lin", detail: "Checked peak flow meter for asthma - 100% normal. Inhaler stored safely.", status: "Verified" }
  ]
};
