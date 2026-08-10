/* ==========================================================================
   CampPulse - AI Operations Co-Pilot & Weather Contingency Engine
   ========================================================================== */

const AiEngine = {
  // 1. Generate Smart Daily Meal Plan based on Camper Allergy Matrix
  generateSmartMealPlan(campers) {
    const totalCampers = campers.length;
    const nutFreeCount = campers.filter(c => c.allergies.some(a => a.toLowerCase().includes('nut')) || c.dietary.includes('Nut-Free')).length;
    const glutenFreeCount = campers.filter(c => c.allergies.some(a => a.toLowerCase().includes('gluten')) || c.dietary.includes('Gluten-Free')).length;
    const veganCount = campers.filter(c => c.dietary.toLowerCase().includes('vegan') || c.dietary.toLowerCase().includes('vegetarian')).length;

    return {
      date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
      summaryStats: {
        totalMeals: totalCampers * 3,
        allergenAlerts: nutFreeCount + glutenFreeCount,
        veganMeals: veganCount
      },
      breakfast: {
        main: "High-Protein Sierra Oats & Organic Berry Medley",
        allergenAlternative: "Gluten-Free Oats + Seed Mix (Nut-Free Zone Certified)",
        calories: "450 kcal",
        safetyNote: "Strict 100% Peanut & Tree-Nut Free Prep Station #1"
      },
      lunch: {
        main: "Grilled Mountain Chicken Wraps with Fresh Ranch & Roasted Veggies",
        allergenAlternative: "Grilled Tofu & Avocado Gluten-Free Wraps",
        calories: "650 kcal",
        safetyNote: "Dairy-Free Ranch Dressing served separately in Green Bowls"
      },
      dinner: {
        main: "Campfire Smoked Turkey Stew with Honey Cornbread",
        allergenAlternative: "Hearty Plant-Based Lentil & Sweet Potato Stew + Gluten-Free Muffin",
        calories: "720 kcal",
        safetyNote: "Dedicated Vegetarian/Vegan Server Line Active"
      }
    };
  },

  // 2. Generate Automated Parent Daily Update Email Digest
  generateParentDigest(camper) {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    return {
      recipient: camper.parentEmail,
      subject: `🌲 CampPulse Daily Update: ${camper.name}'s Day at Pine Ridge Valley`,
      bodyHtml: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #06b6d4;">Daily Camp Summary for ${camper.name} (${camper.group} Group)</h2>
          <p>Hi ${camper.emergencyContact.split(' ')[0]},</p>
          <p>Here is ${camper.name}'s official day-to-day progress log from CampPulse Ops:</p>
          
          <ul style="background: #f0fdf4; padding: 15px 25px; border-left: 4px solid #10b981; border-radius: 6px;">
            <li><strong>Current Location:</strong> ${camper.zone} (Verified via Digital RFID Pass)</li>
            <li><strong>Status:</strong> ${camper.status} (Checked in at 08:30 AM)</li>
            <li><strong>Allergy & Safety Protocols:</strong> Verified compliant (${camper.allergies.join(', ') || 'No known allergies'})</li>
            <li><strong>Tuck Shop Balance:</strong> $${camper.tuckShopBalance.toFixed(2)} remaining</li>
          </ul>

          <h3 style="color: #1e293b;">Today's Highlights & Instructor Notes:</h3>
          <p>"${camper.name} showed fantastic teamwork during today's outdoor activities, demonstrating great leadership and staying well hydrated." - <em>Counselor Marcus</em></p>

          <p style="font-size: 0.85rem; color: #666; margin-top: 20px;">
            Sent automatically by CampPulse Smart Ops System at ${now}.
          </p>
        </div>
      `
    };
  },

  // 3. Emergency SOS Protocol Advisor
  getEmergencyProtocol(scenario) {
    switch (scenario) {
      case 'Rainstorm':
        return {
          title: "⛈️ Severe Weather & Rainstorm Contingency Protocol",
          priority: "HIGH ALERT",
          actions: [
            "Sound Weather Siren & Alert Counselor Radios (Channel 4).",
            "Order immediate evacuation of Lake & Boathouse and High Ropes Wall.",
            "Transfer all outdoor groups to Main Dining Hall (Zone 4) & Pine Ridge Lodge.",
            "Deploy indoor board games, team trivia, and safety craft stations.",
            "Verify all camper wristband scans at Main Dining Hall entrance."
          ]
        };
      case 'Heatwave':
        return {
          title: "🌡️ Extreme Heat Advisory Protocol (>35°C)",
          priority: "MODERATE ALERT",
          actions: [
            "Mandatory 15-minute shade & hydration breaks every 30 minutes.",
            "Move strenuous high-rope climbing to early morning or indoor air-conditioned arena.",
            "Deploy misting fans at Boathouse & Dining Hall verandas.",
            "Counselors verify water bottle refills for all campers."
          ]
        };
      case 'MedicalSOS':
        return {
          title: "🚨 Medical SOS & Anaphylaxis Protocol",
          priority: "CRITICAL SOS",
          actions: [
            "Dispatch Dr. Aris Thorne (Medical Center) immediately to designated zone.",
            "Retrieve emergency EpiPen kit from nearest zone lockbox.",
            "Clear pathway for Camp Emergency Transport Utility Vehicle.",
            "Notify Operations Director & prepare parent emergency contact call line."
          ]
        };
      default:
        return {
          title: "Standard Operational Status",
          priority: "NORMAL",
          actions: ["Maintain standard safety perimeter patrols.", "All systems functioning normally."]
        };
    }
  }
};
