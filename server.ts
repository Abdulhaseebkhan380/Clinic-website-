import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini AI
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("WARNING: GEMINI_API_KEY environment variable is not set. AI assessment will run in mock mode.");
  }

  // --- API ROUTE FOR WELLNESS ASSESSMENT ---
  app.post("/api/wellness-assessment", async (req, res) => {
    try {
      const { healthGoal, symptoms, otherContext } = req.body;
      
      if (!healthGoal) {
        return res.status(400).json({ error: "Health goal selection is required." });
      }

      const activeSymptoms = Array.isArray(symptoms) ? symptoms.join(", ") : "None highlighted";
      const personalNotes = otherContext || "None provided";

      const prompt = `You are a virtual clinic assistant for Dr. Morgan Winton, ND (Naturopathic Doctor in Toronto, with 20+ years of experience).
A patient has completed an interactive pre-screening wellness questionnaire. Analyze these inputs and compile a personalized naturopathic educational exploration plan that Dr. Morgan Winton might investigate.

Patient Profile:
- Primary Health Goal/Category: ${healthGoal}
- Current Active Symptoms: ${activeSymptoms}
- Patient Personal Concerns & Context: ${personalNotes}

You MUST return a JSON response matching the following schema. Deliver supportive, evidence-informed, patient-centric educational observations. Strictly adhere to safe naturopathic guidelines (no direct clinical diagnosis, no prescribing medications; focus on system imbalances, dietary considerations, restorative nutrients, and lab tests to consider).

JSON Schema requirements:
- "overview": A compassionate, professional summary (2-3 sentences) acknowledging their concerns and introducing Dr. Morgan Winton's holistic approach to this specific focus (e.g. digestive, hormonal, or fertility vitality).
- "potentialImbalances": Array of 2-3 potential underlying systemic imbalances worth exploring further (e.g. hypochlorhydria, adrenal adaptation, luteal phase defect), with a brief 1-sentence layperson explanation of why.
- "nutritionalDietaryFocus": Array of 3 specific dietary patterns, healing foods, or key nutrients (like prebiotic fibers, zinc, magnesium, anti-inflammatory fats) that support these symptoms, customized to their primary goal.
- "supportiveLifestyleRemedies": Array of 3 actionable modern wellness techniques (e.g. vagus nerve stimulation, contrast showers, specific breathing cadences, circadian sleep hygiene) suited to their state.
- "recommendedLabTests": Array of 2-3 advanced functional lab tests Dr. Winton frequently uses that would be highly relevant to discuss during their first consultation (e.g., DUTCH test for hormones, Comprehensive Stool Analysis, SIBO breath test, or comprehensive thyroid panel), with a brief explanation of what it measures.
- "naturopathicAconite": A final, warm, encouraging sign-off note (1-2 sentences) on how healing takes time and inviting them to book a complete diagnostic audit with Dr. Morgan Winton.
- "medicalDisclaimer": A standard protective clinical disclaimer stating that this assessment is strictly for educational purposes and does not replace professional medical advice, diagnosis, or treatment.

Synthesize realistic and highly-specific data tailored exactly to the category "${healthGoal}" and current symptoms "${activeSymptoms}". Ensure the tone is empathetic, scientifically-grounded, modern, and clinical.`;

      if (!ai) {
        // Fallback mock response in case API key is missing
        return res.json(getMockAssessment(healthGoal, symptoms, otherContext));
      }

      console.log(`Querying Gemini (gemini-3.5-flash) for wellness assessment in category: ${healthGoal}...`);

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            required: [
              "overview",
              "potentialImbalances",
              "nutritionalDietaryFocus",
              "supportiveLifestyleRemedies",
              "recommendedLabTests",
              "naturopathicAconite",
              "medicalDisclaimer"
            ],
            properties: {
              overview: { type: Type.STRING },
              potentialImbalances: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              nutritionalDietaryFocus: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              supportiveLifestyleRemedies: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              recommendedLabTests: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              naturopathicAconite: { type: Type.STRING },
              medicalDisclaimer: { type: Type.STRING }
            }
          },
          temperature: 0.7,
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Received empty response from Gemini AI.");
      }

      const cleanJson = JSON.parse(responseText.trim());
      return res.json(cleanJson);

    } catch (error: any) {
      console.error("Error in AI wellness assessment api:", error);
      // Return a professional mock response if the API call fails or times out
      const fallback = getMockAssessment(req.body.healthGoal, req.body.symptoms, req.body.otherContext);
      return res.status(200).json({
        ...fallback,
        isDemoFallback: true,
        fallbackMessage: "Note: Running in high-fidelity demonstration mode."
      });
    }
  });

  // --- HEALTH CHECK ---
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date() });
  });

  // --- BOOKING REQUEST SIMULATION ---
  app.post("/api/book-consultation", (req, res) => {
    const { name, email, phone, mainGoal, preferredTime, referralSource, notes } = req.body;
    
    if (!name || !email || !phone || !mainGoal) {
      return res.status(400).json({ error: "Required fields (Name, Email, Phone, Main Goal) are missing." });
    }

    // Capture standard simulated intake logging
    console.log(`Booking request received from ${name} for ${mainGoal}`);

    return res.json({
      success: true,
      message: "Consultation request successfully lodged with Dr. Morgan Winton's intake coordinator.",
      bookingId: `MW-${Math.floor(100000 + Math.random() * 900000)}`,
      appointmentBrief: {
        patientName: name,
        serviceArea: mainGoal,
        coordinatorNotes: notes ? "Detailed notes collected" : "Standard intake",
        preferredTime: preferredTime || "Flexible weekdays",
      }
    });
  });

  // --- INTEGRATION WITH VITE FOR ASSET SERVING ---
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application successfully listening on http://0.0.0.0:${PORT}`);
  });
}

// Complete mock generator representing Dr. Morgan Winton's clinic logic
function getMockAssessment(healthGoal: string, symptoms: string[] = [], otherContext: string = "") {
  const goal = healthGoal || "General Wellness";
  const syms = symptoms.length > 0 ? symptoms : ["energy fluctuations"];
  
  const mockDatabase: Record<string, any> = {
    "Fertility & Reproductive Health": {
      overview: "Optimizing fertility requires looking deeply at the endocrine landscape, egg/sperm quality, and cycle regularity. Dr. Morgan Winton, ND, applies clinical strategies to prepare your body for natural conception, IVF, or IUI support.",
      potentialImbalances: [
        "Hormonal Disharmony: Stress-induced progesterone insufficiency or estrogen dominance which impairs optimal uterine lining development.",
        "Egg Quality Stress: Elevated cellular oxidative stress in follicular fluid which can affect ovarian reserve response.",
        "Nutrient Inadequacies: Suboptimal levels of key micronutrients (such as Active Folate, CoQ10, and Zinc) required for early embryonic signaling."
      ],
      nutritionalDietaryFocus: [
        "Progesterone-Supporting Healthy Fats: Emphasize extra virgin olive oil, wild-caught salmon, and avocados to build healthy steroid hormone building blocks.",
        "Antioxidant-Rich Mediterranean Foods: Direct concentration on colorful berries, dark leafy greens, and nuts to protect cellular mitochondrial health.",
        "Cruciferous Indoles: Broccoli, brussels sprouts, and cauliflower to guide safe liver clearance of excess environmental estrogens."
      ],
      supportiveLifestyleRemedies: [
        "Basal Body Temperature (BBT) & Cervical Mucus Charting: Developing a scientific understanding of your specific unique ovulation patterns.",
        "Contrast Sitz Baths: Alternating warm and cool sitz baths to stimulate robust pelvic circulation and uterine blood flow.",
        "Acupuncture Micro-Breaks: Standard daily 10-minute diaphragmatic breathing to pacify key stress neurotransmitters that hinder healthy fertility pathways."
      ],
      recommendedLabTests: [
        "DUTCH Test (Dried Urine test for Comprehensive Hormones): Provides deep metabolized views of progesterone, estrogens, testosterone, and adrenal cycles.",
        "Day 3 Ovarian Reserve Panel: Crucial measuring of FSH, LH, Estradiol, and anti-Müllerian Hormone (AMH) to identify your hormonal starting baseline."
      ],
      naturopathicAconite: "Your fertility journey is highly personal. Transforming these health bases is key to building a nurturing internal space for conception.",
      medicalDisclaimer: "Educational Only. This guidance is informational and does not constitute formal medical prescription or specific fertility diagnostic criteria."
    },
    "Hormone Balancing & Midlife Health": {
      overview: "Hormone modulation is intricate. From thyroid slowdowns to perimenopausal fluctuations, Dr. Morgan Winton, ND, aims to restore endocrine rhythms so you feel like yourself again.",
      potentialImbalances: [
        "HPA-Axis Dysfunction (Adrenal Fatigue): Persistent cortisol elevations leaving you feeling 'tired yet wired' and dampening thyroid function.",
        "Estrogen/Progesterone Ratio Shift: The hormonal mismatch of peri-menopause leading to sleep disruptions, mood changes, and temperature shifts.",
        "Impaired Thyroid Metabolism: Suboptimal conversion of inactive T4 hormone to metabolically active T3 within your peripheral cells."
      ],
      nutritionalDietaryFocus: [
        "Trace Mineral Infusions: Incorporate pumpkin seeds (zinc) and brazil nuts (selenium) specifically required for active thyroid synthesis.",
        "Magnesium Bisglycinate: A gentle bioavailable form of magnesium to soothe muscle tightness and promote restorative restorative deep sleep cycles.",
        "Ground Flaxseeds: Providing gentle phytoestrogens which help lock onto excess receptors, balancing both high and low estrogen symptoms."
      ],
      supportiveLifestyleRemedies: [
        "Vagus Nerve Strengthening: Daily cool-water face splashes and humming to trigger the body's parasympathetic rest-and-restore shift.",
        "Morning Sunlight Saturation: Step outside into natural daylight for 10-15 minutes upon waking to stabilize melatonin production for night sleep.",
        "Somatic Resistance Loading: Moderate weight lifting 3 times a week to improve cellular insulin sensitivity and bone density support."
      ],
      recommendedLabTests: [
        "Comprehensive 6-Marker Thyroid Panel: Measuring TSH, Free T4, Free T3, Reverse T3, and anti-thyroid antibodies, rather than just TSH alone.",
        "Salivary Cortisol Awakening Response (CAR): Mapping adrenal cortisol curves at 4 distinct points of the day to evaluate genuine physical stress handling."
      ],
      naturopathicAconite: "Hormones adjust constantly. Modulating these foundational pillars helps clear the brain fog and restore your vibrant resilience.",
      medicalDisclaimer: "Educational Only. This guidance is informational and does not replace medical diagnostics or custom prescription of BHRT."
    },
    "Digestive Reinvention": {
      overview: "True health begins in the gut. Issues like bloating, gas, and irregular bowel patterns reflect deeper structural, microbial, and inflammatory imbalances that Dr. Morgan Winton, ND, systematically unravels.",
      potentialImbalances: [
        "Low Digestive Acid & Enzyme Secretion: Underproduction of stomach acid (hypochlorhydria) preventing adequate clean-down of food proteins.",
        "Small Intestinal Bacterial Overgrowth (SIBO): Normal colonic bacteria migrating upward into the small intestine, fermenting fibers and causing immediate bloating.",
        "Intestinal Permeability (Leaky Gut): Compromised cellular junctions of the intestinal lining allowing micro-food antigens to trigger low-grade immune defense."
      ],
      nutritionalDietaryFocus: [
        "Bone Broth or L-Glutamine: Rich in fundamental amino acids required to repair, seal, and protect the delicate gut mucosal lining.",
        "Gentle Bitter Herbage: Dandelion greens, arugula, or apple cider vinegar before main meals to naturally trigger your own stomach acid and bile.",
        "Non-Gas Forming Soluble Fibers: Psyllium husks or partially hydrolyzed guar gum (PHGG) to foster balanced short-chain fatty acids (SCFAs)."
      ],
      supportiveLifestyleRemedies: [
        "Mindful Meal Cadence: Chew every mouthful at least 30 times, keeping meals strictly electronic-free and relaxed.",
        "Abdominal Massage Therapy: Gentle clockwise belly stroking to soothe nervous spasms and coordinate smooth enteric wave contractions.",
        "Digestive Fasting Intervals: Complete a 4-hour break between daily meals to allow the Migrating Motor Complex (MMC) to sweep out residual bacteria."
      ],
      recommendedLabTests: [
        "3-Hour Lactulose SIBO Breath Test: Measures output gases (hydrogen & methane) which indicate bacterial colonization of the small bowel.",
        "Comprehensive GI-MAP Stool Analysis: Deep DNA PCR mapping of good gut flora, pathogens, yeast strains, digestive markers, and immune proteins."
      ],
      naturopathicAconite: "Healing your digestion has positive ripple effects on your brain, energy levels, and structural health. A calm gut establishes a calm body.",
      medicalDisclaimer: "Educational Only. This guidance is informational and does not replace gastroenterology examination or medical prescription."
    }
  };

  const defaultMock = {
    overview: `Your wellness assessment centers on restoring metabolic efficiency and vitality. Dr. Morgan Winton, ND, focuses on evidence-based strategies to target the root cause of symptoms like ${syms.slice(0, 2).join(" and ")}.`,
    potentialImbalances: [
      "Subclinical Mitochondrial Sleep: Reduced cellular respiration causing sluggish daytime recovery.",
      "Systemic Adreno-Imbalance: Chronic minor stress keeping the body in a cortisol-centered metabolic storage state."
    ],
    nutritionalDietaryFocus: [
      "Methylation Co-Factors: Load up on vitamin B12 and folate via deep leafy greens to catalyze cellular energy production.",
      "Electrolyte Integration: Mineralize water with a pinch of real unrefined salt and potassium sources to bolster cellular voltage."
    ],
    supportiveLifestyleRemedies: [
      "Circadian Sync: Sleep and rise at identical times weekdays and weekends to set solid hormonal clocks.",
      "Contrast Water Hydrotherapy: 30 seconds of cold water at the end of daily showers to raise immune resilience and alertness."
    ],
    recommendedLabTests: [
      "Comprehensive Metabolic Panel & Iron: Checks thyroid (TSH), hemoglobin, ferritin (iron storage), vitamin D, and standard cellular values.",
      "Organic Acid Urine Test (OAT): Analyzes metabolic byproducts to reveal cellular energy generation, neurotransmitter balances, and yeast markers."
    ],
    naturopathicAconite: "Your vitality is ready to expand. Uncovering subtle nutrient and biological imbalances is the first step toward high-performance daily living.",
    medicalDisclaimer: "Educational Only. This guidance is informational and is not intended to replace formal family practitioner diagnostic evaluation or prescription."
  };

  return mockDatabase[goal] || defaultMock;
}

startServer().catch((err) => {
  console.error("Critical server startup error:", err);
  process.exit(1);
});
