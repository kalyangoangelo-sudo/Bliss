const products = [

    {
        id: 1,
        name: "Moringa Powder",
        category: "Herbal Powders",
        price: 25000,
        image: "Moringa_Powder.jpeg",
        description: "Pure moringa leaf powder — rich in vitamins, minerals and antioxidants. Supports energy, immunity and overall vitality.",
        use: "Mix 1 teaspoon into water, juice or smoothies daily.",
        featured: true
    },

    {
        id: 2,
        name: "Moringa Seeds Powder",
        category: "Herbal Powders",
        price: 28000,
        image: "Moringa_Seeds_Powder.jpeg",
        description: "Ground moringa seeds known for their anti-inflammatory and purifying properties. A powerful addition to any wellness routine.",
        use: "Add a small amount to warm water or food once daily.",
        featured: true
    },

    {
        id: 3,
        name: "Okra Powder",
        category: "Herbal Powders",
        price: 22000,
        image: "Okra_Powder.jpeg",
        description: "Dried and milled okra powder — a natural source of fibre, folate and antioxidants. Supports digestive health and blood sugar balance.",
        use: "Stir into water, soups or smoothies as needed.",
        featured: true
    },

    {
        id: 4,
        name: "Cloves Powder",
        category: "Herbal Powders",
        price: 20000,
        image: "Cloves_Powder.jpeg",
        description: "Finely ground cloves with natural antibacterial and anti-inflammatory properties. Used to support oral health and digestion.",
        use: "Use in cooking or add a pinch to warm water with honey.",
        featured: false
    },

    {
        id: 5,
        name: "Rosella Powder",
        category: "Herbal Powders",
        price: 22000,
        image: "Rosela_Powder.jpeg",
        description: "Hibiscus rosella powder — naturally tart and high in Vitamin C. Supports heart health, blood pressure and immune function.",
        use: "Brew as a tea or blend into drinks.",
        featured: false
    },

    {
        id: 6,
        name: "Menstrual Relief Powder",
        category: "Women's Wellness",
        price: 30000,
        image: "Mensral_Relif_Powder.jpeg",
        description: "A specially formulated herbal blend to ease menstrual discomfort. Made from natural ingredients known for their soothing properties.",
        use: "Take as directed. Consult a health professional if symptoms persist.",
        featured: true
    },

    {
        id: 7,
        name: "Weight Gain Porridge",
        category: "Nutrition",
        price: 35000,
        image: "Weight_gain_Poredge.jpeg",
        description: "A nutritious herbal porridge blend designed to support healthy weight gain. Rich in natural carbohydrates, proteins and herbal nutrients.",
        use: "Prepare as a porridge with warm water or milk. Take daily.",
        featured: true
    },

    {
        id: 8,
        name: "Excreta Powder",
        category: "Digestive Health",
        price: 25000,
        image: "Excreta_Powder2.jpeg",
        description: "An herbal digestive support powder formulated to promote healthy bowel movement and gut function.",
        use: "Mix with water and take as directed.",
        featured: false
    },

    {
        id: 9,
        name: "Greek Seeds",
        category: "Herbal Seeds",
        price: 20000,
        image: "Greek_Seeds.jpeg",
        description: "Whole fenugreek (greek) seeds — traditionally used to support digestion, regulate blood sugar and promote lactation.",
        use: "Soak overnight and consume, or brew as a tea.",
        featured: false
    },

    {
        id: 10,
        name: "Greek Seed Powder",
        category: "Herbal Powders",
        price: 24000,
        image: "Greek_Seed_Powder.jpeg",
        description: "Finely ground fenugreek seeds for easy use. Shares all the benefits of whole fenugreek with greater convenience.",
        use: "Add a teaspoon to warm water, food or drinks daily.",
        featured: false
    },

    {
        id: 11,
        name: "S.M Powder",
        category: "Herbal Powders",
        price: 28000,
        image: "S.M_Powder2.jpeg",
        description: "A specialised herbal powder blend. Contact us for detailed product information and usage guidance.",
        use: "Use as directed.",
        featured: false
    },

    {
        id: 12,
        name: "Powdered Kitafeli",
        category: "Herbal Powders",
        price: 22000,
        image: "powerded_Kitafeli..jpeg",
        description: "Ground kitafeli herb — a traditional East African plant known for its medicinal uses. Contact us for more details.",
        use: "Use as directed.",
        featured: false
    },

    {
        id: 13,
        name: "Wellness Tea",
        category: "Herbal Teas",
        price: 30000,
        image: "WellNess_Tea.jpeg",
        description: "A soothing herbal tea blend crafted to support daily wellness. Made from carefully selected natural herbs.",
        use: "Brew one sachet or teaspoon in hot water for 5 minutes. Drink once or twice daily.",
        featured: true
    },

    {
        id: 14,
        name: "Power Honey",
        category: "Natural Sweeteners",
        price: 40000,
        image: "Power_Honey.jpeg",
        description: "Raw natural honey infused with energising herbs. A powerful combination of honey's natural benefits and herbal goodness.",
        use: "Take a spoonful directly or mix into warm water or tea.",
        featured: true
    },

    {
        id: 15,
        name: "Man Power",
        category: "Men's Wellness",
        price: 50000,
        image: "Man_Power.jpeg",
        description: "An herbal formulation designed to support men's vitality, energy and general wellbeing.",
        use: "Take as directed. Consult a health professional before use.",
        featured: true
    },

    {
        id: 16,
        name: "Estro Well",
        category: "Women's Wellness",
        price: 45000,
        image: "Estro_Well.jpeg",
        description: "A herbal supplement formulated to support hormonal balance and female reproductive wellness.",
        use: "Take as directed. Consult a health professional before use.",
        featured: false
    },

    {
        id: 17,
        name: "Castro Oil",
        category: "Natural Oils",
        price: 20000,
        image: "Castro_Oil.jpeg",
        description: "Pure castor oil — a versatile natural oil used for hair growth, skin moisturising and digestive support.",
        use: "Apply to hair and skin, or take a small amount orally as a laxative.",
        featured: false
    },

    {
        id: 18,
        name: "Rose Water",
        category: "Natural Oils",
        price: 25000,
        image: "Rose_Water.jpeg",
        description: "Pure rose water with natural anti-inflammatory and antioxidant properties. Used for skin care and culinary purposes.",
        use: "Apply to skin as a toner, or add to food and drinks.",
        featured: false
    },

    {
        id: 19,
        name: "Lilly Hair Oil",
        category: "Hair Care",
        price: 35000,
        image: "Lilly_Hair,.jpeg",
        description: "A nourishing herbal hair oil formulated to strengthen hair, reduce breakage and promote a healthy scalp.",
        use: "Massage into scalp and through hair. Leave in or rinse after 30 minutes.",
        featured: false
    },

    {
        id: 20,
        name: "Immunity Booster",
        category: "Immunity",
        price: 45000,
        image: "Imun_Booster.PNG",
        description: "A potent herbal blend formulated to strengthen the immune system and support the body's natural defences.",
        use: "Take as directed daily for best results.",
        featured: true
    },

    {
        id: 21,
        name: "Tonic",
        category: "Immunity",
        price: 50000,
        image: "Tonic2.jpeg",
        description: "A revitalising herbal tonic to boost energy, support immunity and restore balance. Made from premium natural ingredients.",
        use: "Take a measured dose daily. Shake well before use.",
        featured: false
    },

    {
        id: 22,
        name: "Bicarbonate of Soda",
        category: "Natural Remedies",
        price: 10000,
        image: "BIacabonate of Soda.jpeg",
        description: "Food-grade bicarbonate of soda — a natural remedy used for digestion, oral care and household use.",
        use: "Dissolve a small amount in water and drink, or use as directed.",
        featured: false
    }

];
