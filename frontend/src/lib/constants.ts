// Class labels and disease remedies for each plant.

export const LABELS: Record<string, string[]> = {
    "Tomato": [
        "Bacterial spot", "Early blight", "Late blight", "Leaf Mold",
        "Septoria leaf spot", "Spider mites", "Target Spot",
        "Yellow Leaf Curl Virus", "Healthy", "Mosaic virus",
    ],
    "Potato": ["Early blight", "Late blight", "Healthy"],
    "Corn":   ["Cercospora leaf spot", "Common rust", "Northern Leaf Blight", "Healthy"],
    "Apple":  ["Apple scab", "Black rot", "Cedar apple rust", "Healthy"],
    "Grape":  ["Black rot", "Esca (Black Measles)", "Leaf blight", "Healthy"],
}

export const REMEDIES: any = {
    // ─── HEALTHY ──────────────────────────────────────────────────────────────
    "Healthy": {
        "overview": "Your plant is in great health! Continue with your current care routine.",
        "causes": [],
        "cures": [],
        "prevention": [
            "Continue regular monitoring every 3–5 days",
            "Maintain proper watering — avoid both drought and waterlogging",
            "Balance fertilization with nitrogen, phosphorus, and potassium",
            "Ensure adequate sunlight and airflow between plants",
        ],
        "products": [],
    },

    // ─── TOMATO ───────────────────────────────────────────────────────────────
    "Bacterial spot": {
        "overview": "Bacterial spot (Xanthomonas spp.) causes water-soaked lesions that turn brown and necrotic on both leaves and fruit, reducing yield and marketability significantly.",
        "causes": [
            "Xanthomonas vesicatoria and related bacteria",
            "Warm temperatures (75–86 °F) combined with rain or overhead irrigation",
            "Contaminated seeds or transplants",
            "Splashing water dispersing bacteria between plants",
        ],
        "cures": [
            "Remove and destroy severely infected plant material",
            "Apply copper-based bactericide (copper hydroxide or copper octanoate) at first sign",
            "Rotate with plant activators like Acibenzolar-S-methyl (Actigard)",
            "Switch to drip irrigation to avoid wetting foliage",
        ],
        "prevention": [
            "Use certified disease-free or resistant seed varieties",
            "Practice 2–3 year crop rotation",
            "Avoid working among plants when they are wet",
            "Apply preventive copper sprays before rainy seasons",
        ],
        "products": [
            {"name": "Kocide 3000 (Copper Hydroxide)", "type": "Bactericide/Fungicide", "usage": "Apply 1.25–2.5 lb/acre; repeat every 7 days during wet periods"},
            {"name": "Badge SC (Copper Sulfate)", "type": "Bactericide", "usage": "0.75–1.5 qt/acre, preventive and early curative spray"},
            {"name": "Actigard 50WG", "type": "Plant Activator", "usage": "Apply 0.33–0.75 oz/acre every 7–14 days to boost systemic resistance"},
            {"name": "Cueva (Copper Octanoate)", "type": "Organic Bactericide", "usage": "Approved for organic production; apply every 7–10 days"},
            {"name": "Bacillus subtilis (Serenade)", "type": "Biological", "usage": "Spray every 5–7 days; best used preventively"},
        ],
    },
    "Early blight": {
        "overview": "Early blight (Alternaria solani) is a fungal disease that starts on older, lower leaves as dark-brown circular spots with concentric rings (target-board appearance), gradually moving upward to defoliate the plant.",
        "causes": [
            "Fungal pathogen Alternaria solani overwintering in soil and crop debris",
            "Warm days (75–84 °F) and cool nights promoting dew formation",
            "Nutrient-stressed or aging plants are most susceptible",
            "High humidity and prolonged leaf wetness",
        ],
        "cures": [
            "Remove infected lower leaves immediately; bag and discard them",
            "Apply chlorothalonil (Daconil) or mancozeb fungicide every 7 days",
            "For organic management: copper fungicide or neem oil spray",
            "Improve plant nutrition — nitrogen deficiency worsens susceptibility",
        ],
        "prevention": [
            "Mulch around base to prevent soil splash onto lower leaves",
            "Practice 3-year crop rotation with non-solanaceous crops",
            "Plant resistant varieties (e.g., 'Defiant PhR', 'Mountain Merit')",
            "Stake or cage plants to improve air circulation",
        ],
        "products": [
            {"name": "Daconil (Chlorothalonil)", "type": "Protectant Fungicide", "usage": "Apply every 7–10 days; do not apply within 14 days of harvest"},
            {"name": "Mancozeb 80WP", "type": "Protectant Fungicide", "usage": "1.5–2 lb/acre; tank-mix with systemic fungicides to prevent resistance"},
            {"name": "Quadris (Azoxystrobin)", "type": "Systemic Fungicide", "usage": "6–15.5 fl oz/acre; limit to 2 sequential applications"},
            {"name": "Bonide Copper Fungicide", "type": "Organic Bactericide/Fungicide", "usage": "Apply at first sign; re-apply after rainfall"},
            {"name": "Neem Oil (70% concentrate)", "type": "Organic", "usage": "Mix 2 tbsp per gallon; spray in the evening every 7–14 days"},
        ],
    },
    "Late blight": {
        "overview": "Late blight (Phytophthora infestans) is one of the most devastating diseases affecting tomato and potato crops. It can destroy entire fields within days under cool, wet conditions. Historically responsible for the Irish Potato Famine.",
        "causes": [
            "Oomycete Phytophthora infestans (water mold, not a true fungus)",
            "High humidity (>90%) and cool to moderate temperatures (60–70 °F)",
            "Wind-borne sporangia that can travel several miles",
            "Overwintering in infected potato tubers or volunteer tomato plants",
        ],
        "cures": [
            "Immediate removal and destruction of infected plants (do NOT compost)",
            "Pruning to increase airflow if infection is localized and caught early",
            "Application of curative-action fungicides (metalaxyl-based products) if detected within 24 hours",
            "Emergency foliar application of phosphorous acid products",
        ],
        "prevention": [
            "Plant resistant varieties (e.g., 'Mountain Magic', 'Defiant PHR', 'Stellar')",
            "Ensure wide plant spacing for maximum air circulation",
            "Water at the base of the plant to keep foliage dry",
            "Avoid overhead irrigation and work in the garden only when foliage is dry",
            "Remove all plant debris at the end of the season to prevent overwintering",
        ],
        "products": [
            {"name": "Daconil (Chlorothalonil)", "type": "Protectant Fungicide", "usage": "Apply every 7–10 days as a preventative measure before disease appears"},
            {"name": "Bonide Liquid Copper Fungicide", "type": "Bactericide/Fungicide", "usage": "Approved for organic gardening; apply at the first sign of disease"},
            {"name": "Revus (Mandipropamid)", "type": "Translaminar Fungicide", "usage": "Highly effective against oomycetes; adheres to the leaf wax"},
            {"name": "Serenade Garden (Bacillus subtilis)", "type": "Biological Fungicide", "usage": "A microbial spray that helps prevent the establishment of late blight"},
            {"name": "Ridomil Gold (Mefenoxam)", "type": "Systemic Fungicide", "usage": "Used in commercial settings for soil or foliar application; curative action"},
        ],
    },
    "Leaf Mold": {
        "overview": "Leaf mold (Passalora fulva) thrives in greenhouse-grown tomatoes under high humidity. Pale yellow spots appear on the upper leaf surface with olive-green or grey mold on the underside, leading to leaf drop and yield loss.",
        "causes": [
            "Fungus Passalora fulva (formerly Cladosporium fulvum)",
            "High relative humidity (>85%) combined with temperatures of 71–75 °F",
            "Poor ventilation in greenhouses or dense outdoor plantings",
        ],
        "cures": [
            "Increase ventilation to reduce humidity below 85%",
            "Remove and destroy infected leaves immediately",
            "Apply chlorothalonil, mancozeb, or copper-based fungicides",
        ],
        "prevention": [
            "Grow resistant varieties (e.g., 'Clermont', 'Cobra')",
            "Space plants adequately and prune to improve airflow",
            "Avoid wetting foliage during irrigation",
        ],
        "products": [
            {"name": "Daconil (Chlorothalonil)", "type": "Protectant Fungicide", "usage": "Every 7–14 days as preventive treatment"},
            {"name": "Mancozeb 75WP", "type": "Protectant Fungicide", "usage": "2 lb/acre; alternate with other modes of action"},
            {"name": "Copper Hydroxide", "type": "Bactericide/Fungicide", "usage": "Apply early season as preventive spray"},
            {"name": "Azoxystrobin (Quadris)", "type": "Systemic Fungicide", "usage": "6–15.5 fl oz/acre; very effective against leaf mold"},
            {"name": "Neem Oil", "type": "Organic", "usage": "Spray every 7 days; helps suppress fungal spore germination"},
        ],
    },
    "Septoria leaf spot": {
        "overview": "Septoria leaf spot (Septoria lycopersici) is one of the most common and destructive fungal diseases of tomatoes. Numerous small spots with dark borders and grey centers develop on lower leaves, progressing upward.",
        "causes": [
            "Fungus Septoria lycopersici surviving in soil and crop debris",
            "Wet weather with temperatures 60–80 °F",
            "Splashing rain or overhead irrigation spreading spores",
        ],
        "cures": [
            "Remove infected lower leaves and dispose of them in the trash",
            "Apply chlorothalonil, mancozeb, or copper fungicide every 7–10 days",
            "Systemic fungicides (azoxystrobin, difenoconazole) for advanced infections",
        ],
        "prevention": [
            "Mulch heavily to prevent soil splash",
            "Stake plants for better air circulation",
            "Rotate crops for at least 2 years",
        ],
        "products": [
            {"name": "Daconil (Chlorothalonil)", "type": "Protectant Fungicide", "usage": "7-day interval; do not exceed 6 applications per season"},
            {"name": "Mancozeb 80WP", "type": "Protectant Fungicide", "usage": "Tank-mix with systemics to broaden disease control"},
            {"name": "Inspire Super (Difenoconazole)", "type": "Systemic Fungicide", "usage": "Curative and protective; apply at first symptoms"},
            {"name": "Bonide Copper Dust", "type": "Organic Fungicide", "usage": "Dust early morning every 7 days"},
            {"name": "Actinovate (Streptomyces lydicus)", "type": "Biological", "usage": "Spray every 7–10 days; mix with water per label"},
        ],
    },
    "Spider mites": {
        "overview": "Two-spotted spider mites (Tetranychus urticae) cause stippling, bronzing, and eventual leaf death by piercing plant cells and sucking out contents. Fine webbing is a telltale sign of heavy infestation.",
        "causes": [
            "Two-spotted spider mite Tetranychus urticae",
            "Hot, dry conditions (above 85 °F, low humidity)",
            "Broad-spectrum insecticide use that kills natural predators",
        ],
        "cures": [
            "Spray plants forcefully with water to dislodge mites",
            "Apply insecticidal soap or neem oil spray to all leaf surfaces including undersides",
            "Use miticides (abamectin, bifenazate) for heavy infestations",
            "Release predatory mites (Phytoseiulus persimilis) for biocontrol",
        ],
        "prevention": [
            "Maintain humidity above 60% to discourage mite populations",
            "Avoid broad-spectrum pesticides that kill beneficial predators",
            "Regularly inspect the underside of leaves for early detection",
        ],
        "products": [
            {"name": "Forbid 4F (Spiromesifen)", "type": "Miticide", "usage": "7 fl oz/acre; do not apply more than 2 times per season"},
            {"name": "Agri-Mek SC (Abamectin)", "type": "Translaminar Miticide", "usage": "Penetrates leaf tissue; apply with crop oil concentrate"},
            {"name": "Insecticidal Soap (M-Pede)", "type": "Organic", "usage": "2% solution; spray all leaf surfaces every 5–7 days"},
            {"name": "Neem Oil (azadirachtin)", "type": "Organic Repellent", "usage": "Spray every 5–7 days; most effective at egg and nymph stages"},
            {"name": "Phytoseiulus persimilis", "type": "Biological (Predatory Mite)", "usage": "Release 5–20 mites/plant when spider mite populations are low"},
        ],
    },
    "Target Spot": {
        "overview": "Target spot (Corynespora cassiicola) produces concentric-ringed brown lesions on tomato leaves. Though it resembles early blight, it tends to affect all plant parts including stems and fruit.",
        "causes": [
            "Fungus Corynespora cassiicola",
            "Warm temperatures (68–82 °F) and high humidity",
            "Extended periods of leaf wetness",
        ],
        "cures": [
            "Apply fungicides containing chlorothalonil, azoxystrobin, or tebuconazole",
            "Remove heavily infected leaf material",
        ],
        "prevention": [
            "Improve air circulation by pruning and proper spacing",
            "Use drip irrigation and avoid wetting foliage",
            "Practice crop rotation",
        ],
        "products": [
            {"name": "Amistar Top (Azoxystrobin + Difenoconazole)", "type": "Systemic Fungicide", "usage": "Curative and protective; broad-spectrum control"},
            {"name": "Headline (Pyraclostrobin)", "type": "Systemic Fungicide", "usage": "Apply at first sign of disease; 7-day intervals"},
            {"name": "Tebuconazole 3.6F", "type": "Systemic Fungicide", "usage": "Very effective; apply every 14 days"},
            {"name": "Daconil (Chlorothalonil)", "type": "Protectant Fungicide", "usage": "7-day preventative spray"},
            {"name": "Copper Octanoate", "type": "Organic Fungicide", "usage": "For organic programs; apply preventively"},
        ],
    },
    "Yellow Leaf Curl Virus": {
        "overview": "Tomato Yellow Leaf Curl Virus (TYLCV) is a whitefly-transmitted begomovirus. Infected plants show severe stunting, yellowing, and upward curling of leaves, with dramatically reduced fruit set. There is no cure once a plant is infected.",
        "causes": [
            "TYLCV (Tomato Yellow Leaf Curl Virus) — a begomovirus",
            "Transmitted exclusively by the silverleaf whitefly (Bemisia tabaci)",
            "Whiteflies acquiring the virus from infected host plants and spreading it",
        ],
        "cures": [
            "No chemical cure exists — remove and destroy infected plants immediately",
            "Control whitefly populations aggressively using systemic insecticides",
        ],
        "prevention": [
            "Plant TYLCV-resistant varieties (e.g., 'HM 1823', 'Shanty', 'Rebelski')",
            "Use reflective silver mulch to repel whiteflies",
            "Use insect-proof nets in greenhouses",
            "Apply systemic insecticides (imidacloprid) at transplanting to reduce whitefly feeding",
            "Remove and bury or burn infected plants promptly",
        ],
        "products": [
            {"name": "Admire Pro (Imidacloprid)", "type": "Systemic Insecticide", "usage": "Drench at transplant; long residual activity against whiteflies"},
            {"name": "Movento (Spirotetramat)", "type": "Systemic Insecticide", "usage": "Phloem-mobile; controls whitefly nymphs on new growth"},
            {"name": "Oberon (Spiromesifen)", "type": "Miticide/Insecticide", "usage": "Effective against whitefly eggs and nymphs"},
            {"name": "Beauveria bassiana (BotaniGard)", "type": "Biological Insecticide", "usage": "Fungal pathogen of whiteflies; spray new growth every 5–7 days"},
            {"name": "Insecticidal Soap (M-Pede)", "type": "Organic Contact", "usage": "Kills exposed nymphs on contact; spray leaf undersides thoroughly"},
        ],
    },
    "Mosaic virus": {
        "overview": "Tomato Mosaic Virus (ToMV) causes a mosaic pattern of light and dark green areas on leaves, along with leaf distortion and reduced fruit quality. It spreads very easily through direct contact, tools, and infected hands.",
        "causes": [
            "Tomato Mosaic Virus (ToMV) — highly contagious RNA virus",
            "Mechanical transmission via contaminated hands, tools, or clothing",
            "Tobacco products can carry and introduce the virus",
        ],
        "cures": [
            "No chemical cure — remove and destroy infected plants",
            "Disinfect all tools with 10% bleach or 70% alcohol after each use",
        ],
        "prevention": [
            "Use certified virus-free seed or resistant varieties",
            "Wash hands thoroughly before handling plants",
            "Do not smoke near tomato plants",
            "Control aphid and thrip populations (potential vectors)",
        ],
        "products": [
            {"name": "Admire Pro (Imidacloprid)", "type": "Systemic Insecticide (Vector Control)", "usage": "Soil drench at transplant to suppress vector insects"},
            {"name": "Serenade Opti (Bacillus subtilis)", "type": "Biological", "usage": "Can help suppress secondary infections; spray preventively"},
            {"name": "Potassium Silicate", "type": "Plant Strengthener", "usage": "Foliar spray; improves plant cell wall strength against mechanical virus entry"},
            {"name": "Spinosad (Entrust SC)", "type": "Organic Insecticide", "usage": "Control thrips and aphids that may spread virus"},
            {"name": "Bleach Solution (10%)", "type": "Sanitation", "usage": "Dip tools between plants to prevent mechanical spread"},
        ],
    },

    // ─── POTATO ───────────────────────────────────────────────────────────────
    "Potato Early blight": {
        "overview": "Potato early blight (Alternaria solani) causes dark, angular lesions with concentric rings on lower leaves, reducing canopy and lowering yield.",
        "causes": [
            "Alternaria solani fungus surviving in infected debris",
            "Warm daytime temperatures with wet or heavy dew at night",
            "Stressed or nutrient-deficient plants",
        ],
        "cures": [
            "Apply chlorothalonil or mancozeb fungicide early",
            "Remove infected foliage to limit spread",
        ],
        "prevention": [
            "Use certified, disease-free seed potatoes",
            "Practice 3-year crop rotation",
            "Fertilize adequately, especially nitrogen",
        ],
        "products": [
            {"name": "Daconil (Chlorothalonil)", "type": "Protectant Fungicide", "usage": "Apply every 7–10 days; start at vine closure"},
            {"name": "Mancozeb 80WP", "type": "Protectant Fungicide", "usage": "2 lb/acre; rotate with systemic fungicides"},
            {"name": "Quadris (Azoxystrobin)", "type": "Systemic Fungicide", "usage": "6–15.5 fl oz/acre; excellent systemic protection"},
            {"name": "Revus (Mandipropamid)", "type": "Translaminar Fungicide", "usage": "8 fl oz/acre; very effective; rainfast in 1 hour"},
            {"name": "Neem Oil", "type": "Organic", "usage": "Alternative organic spray at 7-day intervals"},
        ],
    },
    "Potato Late blight": {
        "overview": "Potato late blight (Phytophthora infestans) caused the Irish Potato Famine. It produces greasy, water-soaked lesions that collapse and rot both foliage and tubers with devastating speed in cool, wet weather.",
        "causes": [
            "Oomycete Phytophthora infestans",
            "Cool (50–70 °F) and very wet conditions — the 'blight triangle'",
            "Infected seed tubers or volunteer plants providing initial inoculum",
        ],
        "cures": [
            "No cure once crop is heavily infected — destroy crop if >30% affected",
            "Apply systemic fungicides (mefenoxam, cymoxanil) within 24 hours of first sign",
            "Harvest tubers only after vines have been dead/killed for 2 weeks",
        ],
        "prevention": [
            "Use certified, blight-free seed potatoes",
            "Plant resistant varieties (e.g., 'Defender', 'Elba', 'Jacqueline Lee')",
            "Apply preventive fungicides every 7 days during wet weather",
            "Destroy all volunteer potato plants and crop debris",
        ],
        "products": [
            {"name": "Ridomil Gold MZ (Mefenoxam + Mancozeb)", "type": "Systemic + Protectant Fungicide", "usage": "2.5 lb/acre; apply before disease onset"},
            {"name": "Revus (Mandipropamid)", "type": "Translaminar Fungicide", "usage": "8 fl oz/acre; excellent curative and protective activity"},
            {"name": "Presidio (Fluopicolide)", "type": "Systemic Fungicide", "usage": "3–4 fl oz/acre; multi-site activity; alternate with other modes"},
            {"name": "Copper-based Fungicide (Kocide)", "type": "Protectant Fungicide", "usage": "1.5–2.0 lb/acre; low cost preventive spray"},
            {"name": "Dithane (Mancozeb)", "type": "Protectant Fungicide", "usage": "2 lb/acre; preventive application every 5–7 days"},
        ],
    },

    // ─── CORN ─────────────────────────────────────────────────────────────────
    "Cercospora leaf spot": {
        "overview": "Gray leaf spot (Cercospora zeae-maydis) causes rectangular grey to tan lesions parallel to leaf veins in corn, which merge to accelerate leaf blighting and significantly reduce yield.",
        "causes": [
            "Fungus Cercospora zeae-maydis overwintering in corn residue",
            "Warm and humid conditions with extended dew periods",
            "Reduced-tillage systems that leave surface crop residue",
        ],
        "cures": [
            "Apply strobilurin or triazole fungicides at tasseling stage",
            "Crop rotation breaks the disease cycle effectively",
        ],
        "prevention": [
            "Plant resistant hybrids — check local extension service ratings",
            "Rotate with non-host crops (soybeans, small grains)",
            "Incorporate crop residue by tillage where feasible",
        ],
        "products": [
            {"name": "Headline AMP (Pyraclostrobin + Metconazole)", "type": "Systemic Fungicide", "usage": "Apply at tasseling (VT) to silk stage; key timing window"},
            {"name": "Quilt Xcel (Azoxystrobin + Propiconazole)", "type": "Systemic Fungicide", "usage": "10.5 fl oz/acre at VT/R1; excellent gray leaf spot control"},
            {"name": "Trivapro (Benzovindiflupyr + Propiconazole + Azoxystrobin)", "type": "Systemic Fungicide", "usage": "Broad-spectrum; strong residual activity"},
            {"name": "Tilt (Propiconazole)", "type": "Triazole Fungicide", "usage": "4 fl oz/acre; economical choice with good efficacy"},
            {"name": "Copper Fungicide (OMRI)", "type": "Organic Protectant", "usage": "Preventive spray for organic corn production"},
        ],
    },
    "Common rust": {
        "overview": "Corn common rust (Puccinia sorghi) produces pustules of brick-red urediniospores on both leaf surfaces, causing premature leaf death and reducing photosynthetic capacity. Sweet corn and popcorn are most susceptible.",
        "causes": [
            "Obligate parasite Puccinia sorghi",
            "Spores blown in on wind from southern latitudes each season",
            "Cool temperatures (60–77 °F) and high relative humidity",
            "Extended periods of leaf wetness from dew or rain",
        ],
        "cures": [
            "Apply triazole or strobilurin fungicide when rust pustules first appear",
            "A single well-timed fungicide application typically provides adequate control",
        ],
        "prevention": [
            "Plant resistant hybrids with Rp resistance genes",
            "Earlier planting dates can minimize late-season rust pressure",
            "Scout fields weekly from V8 stage onward",
        ],
        "products": [
            {"name": "Stratego YLD (Trifloxystrobin + Prothioconazole)", "type": "Systemic Fungicide", "usage": "4 fl oz/acre; apply at first sign of rust — excellent efficacy"},
            {"name": "Headline EC (Pyraclostrobin)", "type": "Strobilurin Fungicide", "usage": "6–12 fl oz/acre; apply before disease onset for best results"},
            {"name": "Proline 480 SC (Prothioconazole)", "type": "Triazole Fungicide", "usage": "5.7 fl oz/acre; excellent systemic rust control"},
            {"name": "Quilt Xcel (Azoxystrobin + Propiconazole)", "type": "Systemic Fungicide", "usage": "10.5 fl oz/acre; dual mode of action for broader spectrum"},
            {"name": "Serenade Opti (Bacillus subtilis)", "type": "Biological Fungicide", "usage": "For organic programs; preventive spray at 5–7 day intervals"},
        ],
    },
    "Northern Leaf Blight": {
        "overview": "Northern corn leaf blight (Exserohilum turcicum) causes large, cigar-shaped grey-green lesions that turn tan as they mature. Severe infections can result in 30–50% yield loss in susceptible hybrids.",
        "causes": [
            "Fungus Exserohilum turcicum overwintering in corn debris",
            "Moderate temperatures (65–80 °F) and high humidity",
            "Continuous corn production with infected surface residue",
        ],
        "cures": [
            "Fungicide application is most effective from V10 to R1 stage",
            "Triazole and strobilurin fungicides provide best control",
        ],
        "prevention": [
            "Use resistant hybrids — Ht genes provide significant protection",
            "Rotate corn with other crops to reduce initial inoculum",
            "Bury or incorporate crop residue",
        ],
        "products": [
            {"name": "Trivapro (Azoxystrobin + Propiconazole + Benzovindiflupyr)", "type": "Systemic Fungicide", "usage": "Apply at VT/R1; excellent NLB control and residual protection"},
            {"name": "Headline AMP (Pyraclostrobin + Metconazole)", "type": "Systemic Fungicide", "usage": "16 fl oz/acre; higher metconazole rate enhances NLB control"},
            {"name": "Inspire Super (Difenoconazole + Cyprodinil)", "type": "Systemic Fungicide", "usage": "8–20 fl oz depending on crop; curative and protective"},
            {"name": "Manzate Pro-Stick (Mancozeb)", "type": "Protectant Fungicide", "usage": "24 fl oz/acre; preventive use; cost-effective for high-risk fields"},
            {"name": "Copper Fungicide", "type": "Organic Protectant", "usage": "For organic corn production — preventive application"},
        ],
    },

    // ─── APPLE ────────────────────────────────────────────────────────────────
    "Apple scab": {
        "overview": "Apple scab (Venturia inaequalis) is the most economically important disease of apple worldwide, causing olive-green to dark brown velvety lesions on leaves and fruit, leading to premature leaf drop and severely unmarketable fruit.",
        "causes": [
            "Ascomycete fungus Venturia inaequalis overwintering in fallen leaves",
            "Cool, wet spring weather (55–75 °F) enabling ascospore release",
            "Primary infections occurring during first 2–6 weeks after bud break",
        ],
        "cures": [
            "Apply fungicides immediately after infection periods using the RIMpro or Maryblyt forecasting models",
            "Captan + sulfur combinations are standard rescue treatment",
        ],
        "prevention": [
            "Rake and destroy fallen leaves to eliminate overwintering inoculum",
            "Plant scab-resistant varieties (e.g., 'Honeycrisp' with partial resistance, 'Liberty', 'Enterprise')",
            "Begin a protectant fungicide program at green tip before infection periods",
        ],
        "products": [
            {"name": "Captan 80WDG", "type": "Protectant Fungicide", "usage": "5 lb/100 gal; apply every 7–10 days; backbone of apple scab programs"},
            {"name": "Manzate (Mancozeb)", "type": "Protectant Fungicide", "usage": "3 lb/100 gal; mix with Captan for synergistic protection"},
            {"name": "Fontelis (Penthiopyrad)", "type": "Systemic SDHI Fungicide", "usage": "18–24 fl oz/acre; excellent curative and kickback activity"},
            {"name": "Rally (Myclobutanil)", "type": "Triazole Fungicide", "usage": "Up to 6 oz/100 gal; curative activity up to 96 hours after infection"},
            {"name": "Lime Sulfur (calcium polysulfide)", "type": "Organic/Dormant Spray", "usage": "Apply at dormant and pink stages to kill overwintering fungal spores"},
        ],
    },
    "Black rot": {
        "overview": "Apple black rot (Botryosphaeria obtusa) causes brown leaf spots, mummified fruit (the black rot 'mummies'), and distinctive cankers on wood that girdle branches and kill them.",
        "causes": [
            "Fungus Botryosphaeria obtusa overwintering in mummified fruit and dead wood",
            "Warm and wet weather conditions during growing season",
            "Wounds and fire blight infections providing entry points",
        ],
        "cures": [
            "Prune out and remove infected wood 8–12 inches beyond visible infection",
            "Remove all mummified fruit from tree and orchard floor",
            "Apply captan or thiophanate-methyl fungicide",
        ],
        "prevention": [
            "Remove all mummified fruit before bud break",
            "Sterilize pruning equipment between trees with 10% bleach solution",
            "Apply protective fungicide from petal fall through mid-summer",
        ],
        "products": [
            {"name": "Captan 80WDG", "type": "Protectant Fungicide", "usage": "Primary fungicide; apply from petal fall through 4th cover spray"},
            {"name": "Topsin M (Thiophanate-methyl)", "type": "Systemic Fungicide", "usage": "Apply at petal fall; excellent black rot and sooty blotch control"},
            {"name": "Pristine (Boscalid + Pyraclostrobin)", "type": "Systemic SDHI Fungicide", "usage": "Apply at petal fall and every 14 days; premium broad-spectrum control"},
            {"name": "Ziram 76DF", "type": "Protectant Fungicide", "usage": "Alternative to captan; good black rot protection"},
            {"name": "Copper Sulfate", "type": "Organic Protectant", "usage": "Apply dormant spray to reduce overwintering inoculum"},
        ],
    },
    "Cedar apple rust": {
        "overview": "Cedar apple rust (Gymnosporangium juniperi-virginianae) requires two hosts — Eastern red cedar (juniper) and apple — to complete its lifecycle. It causes bright orange spots on apple leaves, severe in areas where both hosts grow nearby.",
        "causes": [
            "Rust fungus Gymnosporangium juniperi-virginianae",
            "Wind-dispersal of aeciospores from juniper galls in spring",
            "Rain events allowing spore germination on apple leaves",
            "Proximity to infected junipers within 2 miles",
        ],
        "cures": [
            "Fungicide applications every 7–10 days during leaf emergence in spring",
            "Myclobutanil or triazole fungicides most effective",
        ],
        "prevention": [
            "Remove nearby Eastern red cedar trees where practical",
            "Plant resistant apple varieties (e.g., 'Freedom', 'Redfree', 'Topaz')",
            "Begin protectant sprays at pink bud stage before infection periods",
        ],
        "products": [
            {"name": "Rally (Myclobutanil)", "type": "Triazole Fungicide", "usage": "Most effective against rust; apply from pink through 3rd cover"},
            {"name": "Immunox (Myclobutanil — home use)", "type": "Triazole Fungicide", "usage": "Homeowner product; spray from pink to 3 weeks after petal fall"},
            {"name": "Bayleton (Triadimefon)", "type": "Triazole Fungicide", "usage": "Apply every 7–10 days during infection periods"},
            {"name": "Sulfur-based Fungicide", "type": "Organic Protectant", "usage": "Apply every 7 days from pink; avoid applying in hot weather"},
            {"name": "Captan 80WDG", "type": "Protectant Fungicide", "usage": "Use as tank-mix with rally for broader spectrum disease control"},
        ],
    },

    // ─── GRAPE ────────────────────────────────────────────────────────────────
    "Grape Black rot": {
        "overview": "Grape black rot (Guignardia bidwellii) causes tan spots with dark borders on leaves, and quickly mummifies berries into hard, shriveled black remains that remain attached to the cluster causing extensive crop loss.",
        "causes": [
            "Ascomycete fungus Guignardia bidwellii overwintering in mummified berries",
            "Wet, warm weather (60–85 °F) with frequent rainfall during early season",
            "Primary infection period: shoot emergence through 3–4 weeks after bloom",
        ],
        "cures": [
            "Remove and destroy all mummified fruit and infected leaves immediately",
            "Fungicide applications from early shoot growth through veraison",
        ],
        "prevention": [
            "Prune for good air circulation and light penetration",
            "Remove mummified berries before bud break each season",
            "Apply fungicides starting at 2-inch shoot growth",
        ],
        "products": [
            {"name": "Mancozeb (Dithane M-45)", "type": "Protectant Fungicide", "usage": "3 lb/100 gal; primary protectant; excellent early-season control"},
            {"name": "Pristine (Boscalid + Pyraclostrobin)", "type": "Systemic Fungicide", "usage": "18.5 oz/acre; excellent control; use after bloom to manage resistance"},
            {"name": "Revus Top (Difenoconazole + Mandipropamid)", "type": "Systemic Fungicide", "usage": "7 fl oz/acre; rainfast in 1 hour; broad-spectrum"},
            {"name": "Copper-based Fungicide", "type": "Organic Protectant", "usage": "Apply prebloom as protectant; commonly used in organic production"},
            {"name": "Luna Sensation (Fluopyram + Trifloxystrobin)", "type": "Systemic SDHI Fungicide", "usage": "4.0 fl oz/acre; premium performance; alternate with other modes"},
        ],
    },
    "Esca (Black Measles)": {
        "overview": "Esca (black measles) is a complex grapevine trunk disease caused by several wood-rotting fungi. Tiger stripe patterns appear on leaves followed by shriveled, discolored ('measled') berries, with internal brown streaking in the wood.",
        "causes": [
            "Complex of fungi: Phaeomoniella chlamydospora, Phaeoacremonium spp., Fomitiporia spp.",
            "Entry through pruning wounds, especially large cuts",
            "Chronic disease persisting in wood for many years",
        ],
        "cures": [
            "No complete cure — surgical removal of infected wood is the best approach",
            "Trunk surgery (removing infected tissue and retraining new shoots) can extend vine life",
            "Sodium arsenite historically used but now banned in most countries",
        ],
        "prevention": [
            "Protect all pruning wounds immediately with wound sealants",
            "Prune in dry conditions and apply Trichoderma-based biocontrols to wounds",
            "Delay pruning until late in dormant season when spore pressure is low",
            "Remove and destroy dead arms and wood showing internal discoloration",
        ],
        "products": [
            {"name": "Topsin M (Thiophanate-methyl)", "type": "Wound Protectant", "usage": "Apply as paste to fresh pruning wounds; standard prevention"},
            {"name": "Botrytis fungicide (Pristine)", "type": "Systemic Fungicide", "usage": "Reduces secondary infections; alternate with other modes of action"},
            {"name": "Vinelite Pruning Wound Sealant", "type": "Physical Barrier", "usage": "Apply immediately after cutting to protect wounds from fungal entry"},
            {"name": "Trichoderma harzianum (RootShield)", "type": "Biological Pruning Treatment", "usage": "Competitive exclusion of pathogens at wound sites"},
            {"name": "Phosphorous Acid (Aliette)", "type": "Systemic Phosphonate", "usage": "Trunk injection or foliar spray; reduces disease severity over time"},
        ],
    },
    "Grape Leaf blight": {
        "overview": "Grape isariopsis leaf spot (Pseudocercospora vitis) causes small, angular brown spots on leaves that coalesce during wet summers, leading to premature defoliation and weakened vines.",
        "causes": [
            "Fungus Pseudocercospora vitis surviving in infected leaf litter",
            "Hot, humid summers with frequent rainfall",
            "Dense canopies with poor air circulation",
        ],
        "cures": [
            "Apply mancozeb or ziram fungicide at first sign of infection",
            "Leaf removal in the fruit zone improves air circulation",
        ],
        "prevention": [
            "Maintain open canopy through shoot positioning and leaf removal",
            "Apply protectant fungicides starting at bloom",
            "Collect and destroy fallen leaves in autumn",
        ],
        "products": [
            {"name": "Mancozeb 75WP", "type": "Protectant Fungicide", "usage": "3 lb/100 gal; apply every 10–14 days during wet seasons"},
            {"name": "Ziram 76DF", "type": "Protectant Fungicide", "usage": "Standard cover spray; good leaf spot control"},
            {"name": "Tebuconazole (Elite)", "type": "Triazole Fungicide", "usage": "Apply at 4 fl oz/acre; systemic and long residual"},
            {"name": "Copper Hydroxide (Kocide 3000)", "type": "Organic Protectant", "usage": "Apply as preventive spray in organic programs"},
            {"name": "Captan 80WDG", "type": "Protectant Fungicide", "usage": "5 lb/acre; broad-spectrum protectant; combine with systemic"},
        ],
    },

    // ─── FALLBACK ─────────────────────────────────────────────────────────────
    "default": {
        "overview": "A plant disease was detected. Apply targeted treatment and improve cultural practices to manage the spread.",
        "causes": [
            "Fungal, bacterial, or viral pathogens",
            "High humidity or excessive moisture",
            "Poor air circulation and overcrowded planting",
        ],
        "cures": [
            "Remove visibly infected leaves and plant material",
            "Apply appropriate fungicide or bactericide based on symptoms",
            "Improve soil drainage and reduce overhead watering",
        ],
        "prevention": [
            "Practice crop rotation every 2–3 seasons",
            "Plant disease-resistant varieties where available",
            "Maintain adequate plant spacing for airflow",
            "Avoid overhead irrigation; use drip systems",
        ],
        "products": [
            {"name": "Copper Fungicide", "type": "Fungicide/Bactericide", "usage": "Spray every 7–10 days; broad-spectrum protection"},
            {"name": "Neem Oil", "type": "Organic", "usage": "Apply weekly in the evening; broad-spectrum control"},
            {"name": "Mancozeb 80WP", "type": "Protectant Fungicide", "usage": "2 lb/acre; apply preventively every 7–10 days"},
            {"name": "Chlorothalonil (Daconil)", "type": "Protectant Fungicide", "usage": "Preventive spray every 7–14 days"},
            {"name": "Bacillus subtilis (Serenade)", "type": "Biological", "usage": "Spray every 5–7 days; best used preventively"},
        ],
    },
}

