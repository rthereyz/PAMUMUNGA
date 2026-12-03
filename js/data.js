/* data.js: ALL your content lives here. Edit text, dates, heights, photos, GPS. */
const TREES = {
  mango: {
    label:"Mango", owner:"Princess Diane N. Amgao", barangay:"Villa Cerveza",
    quick:[["Species","Mangifera indica"],["Planted","2026-09-01"],["Height","see log"],["Place","Villa Cerveza"]],
    story:["I chose the mango because it is the fruit that gathers my family every summer. My grandmother used to hand out ripe mangoes to neighbors, and I want to be the person who keeps that tradition alive in Villa Cerveza.",
           "The mango is also our national fruit, and it grows well in Mindoro's climate. Planting one made me realize how slow and patient nature is compared with the fast apps I study in Computer Studies.",
           "<h3>STS reflection:</h3> Technology helps me measure and share my tree's growth, while science explains why it grows. Society decides whether the tree survives, so we have to care together."],
    sci:{sci:"Mangifera indica", family:"Anacardiaceae", origin:"South Asia",
      status:"See conservation status card",
      iucn:"No published IUCN Red List assessment found (not assessed).",
      denr:"Not listed among threatened plant species in DENR DAO 2017-11.",
      funFact:"Mango leaves often start out a rosy bronze before turning glossy green—this tree gets a tiny color-change moment as it grows!",
      growth:"Moderate; fruit in about 3 to 6 years for grafted trees", height:"10 to 40 m", roots:"Deep taproot with spreading feeder roots",
      leaf:"Long, leathery, dark green leaves; young leaves are reddish", bark:"Dark, rough, becomes furrowed with age",
      flower:"Small yellow-pink flower clusters in the dry season", life:"Can live over 100 years",
      habitat:"Tropical lowlands", soil:"Deep, well-drained loam", water:"Tolerates dry spells once established", sun:"Full sun",
      eco:"Flowers feed bees and other pollinators; fruit feeds birds and bats.",
      benefit:"Absorbs carbon, gives shade, helps hold soil, and provides food and income.",
      photo:"Through photosynthesis the leaves take in CO₂ and release oxygen, storing carbon in wood and fruit. Its canopy also cools the surrounding air."},
    map:{lat:13.1118377, lon:121.1719357, gps:"13.1118377° N, 121.1719357° E",
      area:"Backyard / community lot in Villa Cerveza, Victoria, Oriental Mindoro",
      near:"Villa Cerveza Elementary School and nearby barangay roads",
      suit:"Full sun, loamy soil that drains well, and enough space for a wide canopy make this a good mango spot.",
      owner:"The land is managed by our family. Barangay planting programs are also active in Victoria.",
      photos:["images/diane-site1.jpg","images/diane-site2.jpg"]},
    log:[{date:"2026-09-15",h:18,d:3.5,cond:"Good",note:"Timeline 1: 4 leaves, sunny and dry soil at planting.",photo:"images/diane-log1.jpg"},
         {date:"2026-09-30",h:27,d:5,cond:"Good",note:"Timeline 2: New growth after a week of steady watering.",photo:"images/diane-log2.jpg"},
         {date:"2026-10-15",h:32,d:6,cond:"Good",note:"Timeline 1: New reddish leaves appeared; watered every 2 days.",photo:"images/diane-log3.jpg"},
         {date:"2026-10-31",h:37,d:6.8,cond:"Excellent",note:"Timeline 2: Canopy is filling out and the soil is still well drained.",photo:"images/diane-log4.jpg"},
         {date:"2026-11-15",h:41,d:7.5,cond:"Good",note:"Timeline 1: Stronger branch development, no visible pests.",photo:"images/diane-log5.jpg"},
         {date:"2026-11-30",h:46,d:8.2,cond:"Excellent",note:"Timeline 2: Strong growth with healthy leaf color and firm stems.",photo:"images/diane-log6.jpg"}],
    co2:22 /* estimated kg CO2 absorbed per year by a mature tree (rough average) */
  },
  lanzones: {
    label:"Lanzones", owner:"Ruther Ace B. Zaragosa", barangay:"Bethel",
    quick:[["Species","Lansium domesticum"],["Planted","2026-09-01"],["Height","see log"],["Place","Bethel"]],
    story:["I picked lanzones because Oriental Mindoro's farmers grow it, and its sweet, sour taste is tied to the fruit stalls we see along the roads. It is a fruit of home for me.",
           "Lanzones needs shade and patience, and it takes years before it bears fruit. That taught me that some good things are long-term projects.",
           "<h3>STS reflection:</h3> Science tells me how the tree grows, technology lets me record and share it, and society, meaning my neighbors in Bethel, decides whether it is protected."],
    sci:{sci:"Lansium domesticum", family:"Meliaceae", origin:"Southeast Asia",
      status:"See conservation status card",
      iucn:"No published IUCN Red List assessment found (not assessed).",
      denr:"Not listed among threatened plant species in DENR DAO 2017-11.",
      funFact:"Lanzones can grow flowers and fruit right from its trunk and branches. It’s like the tree is wearing its fruit as little decorations!",
      growth:"Slow; fruit after about 8 to 15 years from seed", height:"15 to 30 m", roots:"Shallow to moderate spreading roots",
      leaf:"Compound leaves with glossy oval leaflets", bark:"Smooth, grey-brown, slightly flaking",
      flower:"Flowers grow on the trunk and branches; fruit in clusters (cauliflory)", life:"Several decades",
      habitat:"Humid tropical lowlands", soil:"Rich, moist, well-drained soil", water:"High; dislikes long droughts", sun:"Partial shade when young",
      eco:"Fruits are eaten by birds, monkeys and other animals; flowers attract insects.",
      benefit:"Absorbs carbon, gives shade, protects soil in humid areas, and produces fruit for income.",
      photo:"Its dense leaves capture sunlight to turn CO₂ and water into sugars and oxygen, locking carbon in wood and roots and keeping the ground cooler."},
    map:{lat:13.1419950, lon:121.2814170, gps:"13.1419950° N, 121.2814170° E",
      area:"Backyard / farm lot in Bethel, Victoria, Oriental Mindoro",
      near:"Bethel area roads, nearby community landmarks, and local farm lots",
      suit:"Moist, rich soil with partial shade from nearby trees fits lanzones, which dislikes harsh dry sun.",
      owner:"The land is managed by our family. Barangay planting programs are also active in Victoria.",
      photos:["images/ruther-site1.jpg","images/ruther-site2.jpg"]},
    log:[{date:"2026-09-15",h:14,d:2.8,cond:"Good",note:"Timeline 1: 5 leaves, 1 branch, moist soil after light rain.",photo:"images/ruther-log1.jpg"},
         {date:"2026-09-30",h:23,d:4,cond:"Good",note:"Timeline 2: Leaves are steady and the shade is helping recovery.",photo:"images/ruther-log2.jpg"},
         {date:"2026-10-15",h:29,d:5,cond:"Fair",note:"Timeline 1: Some leaf tips browned; added mulch and shade.",photo:"images/ruther-log3.jpg"},
         {date:"2026-10-31",h:33,d:5.8,cond:"Good",note:"Timeline 2: Recovery is visible with new shoots and better moisture.",photo:"images/ruther-log4.jpg"},
         {date:"2026-11-15",h:37,d:6.3,cond:"Good",note:"Timeline 1: Stronger growth under partial shade and regular care.",photo:"images/ruther-log5.jpg"},
         {date:"2026-11-30",h:40,d:7,cond:"Good",note:"Timeline 2: Healthy branch formation and steady canopy spread.",photo:"images/ruther-log6.jpg"}],
    co2:15
  }
};

const REFS = [
  "Litz, R. E. (Ed.). (2009). <i>The mango: Botany, production and uses</i> (2nd ed.). CABI.",
  "Lim, T. K. (2012). <i>Edible medicinal and non-medicinal plants: Volume 4, Fruits</i>. Springer.",
  "International Union for Conservation of Nature. (n.d.). <i>The IUCN Red List of Threatened Species</i>. https://www.iucnredlist.org",
  "Department of Environment and Natural Resources. (2017). <i>DENR Administrative Order No. 2017-11: Updated National List of Threatened Philippine Plants and their Categories</i>."
];

const SDGS = [
  ["SDG 13: Climate Action","Trees absorb CO₂ as they grow. Our two trees start a small carbon store and show neighbors how to help."],
  ["SDG 15: Life on Land","Trees restore habitat for birds and insects and hold soil, slowing erosion and land degradation."],
  ["SDG 2: Zero Hunger","Mango and lanzones give food and income for families once they bear fruit."],
  ["SDG 11: Sustainable Cities and Communities","Shade trees cool barangays and make neighborhoods healthier to live in."]
];
