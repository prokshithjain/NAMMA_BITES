const titles = [
  "Vidyarthi_Bhavan", "Mavalli_Tiffin_Room", "Koshy's", "The_Leela_Palace_Bengaluru", "Central_Tiffin_Room_Bangalore",
  "Saravana_Bhavan", "Haldiram's", "Indian_Coffee_House", "Bikanervala", "Buhari_Hotel",
  "Masala_dosa", "Idli", "Vada_(food)", "Upma", "Bisi_Bele_Bath", "Pongal_(dish)", "Pesarattu", "Appam", "Puttu", "Neer_dosa",
  "Butter_chicken", "Tandoori_chicken", "Rogan_josh", "Chicken_tikka_masala", "Dal_makhani", "Palak_paneer", "Chole_bhature", "Aloo_gobi", "Naan", "Biryani"
];

async function check() {
  const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=thumbnail&pithumbsize=600&titles=${encodeURIComponent(titles.join('|'))}`;
  const res = await fetch(url);
  const data = await res.json();
  const found = [];
  if (data.query && data.query.pages) {
    for (const key of Object.keys(data.query.pages)) {
      const page = data.query.pages[key];
      if (page.thumbnail) {
        found.push(page.title);
      }
    }
  }
  console.log("Found images for:", found);
}

check();
