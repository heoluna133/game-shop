const bcrypt = require("bcryptjs");
const Game = require("./models/Game");
const User = require("./models/User");

const sampleGames = [
  {
    title: "The Witcher 3: Wild Hunt",
    price: 650000,
    category: "RPG",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    description: "The Witcher 3 là game RPG thế giới mở nơi người chơi vào vai Geralt of Rivia, săn quái vật, làm nhiệm vụ và khám phá một thế giới fantasy rộng lớn."
  },
  {
    title: "Sekiro: Shadows Die Twice",
    price: 890000,
    category: "Action",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg",
    description: "Sekiro là game hành động góc nhìn thứ ba với lối chơi thử thách cao, lấy bối cảnh Nhật Bản thời phong kiến cùng những trận đấu kiếm căng thẳng."
  },
  {
    title: "Hades",
    price: 450000,
    category: "Action",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg",
    description: "Hades là game hành động roguelike nơi người chơi chiến đấu để thoát khỏi địa ngục với gameplay nhanh, mượt và cực cuốn."
  },
  {
    title: "Hollow Knight",
    price: 220000,
    category: "Adventure",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    description: "Hollow Knight là game phiêu lưu hành động 2D với thế giới ngầm rộng lớn, đậm chất bí ẩn, khám phá và chiến đấu đầy thử thách."
  },
  {
    title: "Stardew Valley",
    price: 180000,
    category: "Adventure",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg",
    description: "Stardew Valley là game mô phỏng nông trại nhẹ nhàng, nơi người chơi trồng trọt, nuôi thú, kết bạn và xây dựng cuộc sống yên bình."
  },
  {
    title: "No Man's Sky",
    price: 780000,
    category: "Sci-Fi",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/275850/header.jpg",
    description: "No Man's Sky là game sinh tồn khám phá không gian, cho phép người chơi du hành giữa hàng tỷ hành tinh với hệ sinh thái đa dạng."
  },
  {
    title: "God of War",
    price: 950000,
    category: "Action",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg",
    description: "God of War đưa người chơi theo chân Kratos và Atreus trong hành trình thần thoại Bắc Âu với những trận chiến mãn nhãn và cốt truyện cảm xúc."
  },
  {
    title: "Marvel's Spider-Man Remastered",
    price: 990000,
    category: "Open World",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg",
    description: "Spider-Man Remastered là game hành động thế giới mở nơi người chơi đu tơ khắp New York, chiến đấu với tội phạm và trải nghiệm câu chuyện siêu anh hùng hấp dẫn."
  },
  {
    title: "Ghost of Tsushima Director's Cut",
    price: 1190000,
    category: "Open World",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg",
    description: "Ghost of Tsushima là game hành động thế giới mở lấy bối cảnh Nhật Bản, nơi người chơi vào vai samurai chiến đấu bảo vệ quê hương."
  },
  {
    title: "Valheim",
    price: 390000,
    category: "Adventure",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/892970/header.jpg",
    description: "Valheim là game sinh tồn co-op lấy cảm hứng từ thần thoại Bắc Âu, nơi người chơi xây dựng căn cứ, khám phá và chiến đấu với boss."
  },
  {
    title: "Sid Meier's Civilization VI",
    price: 700000,
    category: "Strategy",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/289070/header.jpg",
    description: "Civilization VI là game chiến thuật theo lượt nơi người chơi xây dựng đế chế, nghiên cứu công nghệ và cạnh tranh với các nền văn minh khác."
  },
  {
    title: "Age of Empires IV",
    price: 850000,
    category: "Strategy",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1466860/header.jpg",
    description: "Age of Empires IV là game chiến thuật thời gian thực tái hiện những nền văn minh nổi tiếng cùng các trận chiến lịch sử quy mô lớn."
  },
  {
    title: "Resident Evil Village",
    price: 890000,
    category: "Horror",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg",
    description: "Resident Evil Village là game kinh dị sinh tồn góc nhìn thứ nhất với bầu không khí u ám, kẻ địch đáng sợ và nhiều pha hành động căng thẳng."
  },
  {
    title: "Terraria",
    price: 170000,
    category: "Adventure",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg",
    description: "Terraria là game sandbox phiêu lưu 2D nơi người chơi đào, xây, chế tạo và chiến đấu trong một thế giới đầy bí ẩn."
  },
  {
    title: "Lies of P",
    price: 920000,
    category: "Action",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1627720/header.jpg",
    description: "Lies of P là game hành động nhập vai phong cách soulslike, lấy cảm hứng từ câu chuyện Pinocchio với bầu không khí đen tối và gameplay thử thách."
  },  
  {
    title: "Baldur's Gate 3",
    price: 950000,
    category: "RPG",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
    description: "Baldur's Gate 3 là game RPG chiến thuật với cốt truyện sâu sắc và nhiều lựa chọn ảnh hưởng kết cục."
  },
  {
    title: "Elden Ring",
    price: 990000,
    category: "RPG",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    description: "Elden Ring là game RPG thế giới mở nơi người chơi khám phá vùng đất Lands Between và chiến đấu với những con boss khổng lồ."
  },
  {
    title: "Dragon's Dogma 2",
    price: 1100000,
    category: "RPG",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2054970/header.jpg",
    description: "Dragon's Dogma 2 là game RPG thế giới mở với hệ thống chiến đấu độc đáo và những con quái vật khổng lồ."
  },
  {
    title: "Helldivers 2",
    price: 790000,
    category: "Shooter",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/553850/header.jpg",
    description: "Helldivers 2 là game bắn súng co-op nơi người chơi cùng đồng đội chiến đấu chống lại các chủng tộc ngoài hành tinh."
  },
  {
    title: "Forza Horizon 5",
    price: 800000,
    category: "Racing",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg",
    description: "Forza Horizon 5 là game đua xe thế giới mở tại Mexico với đồ họa tuyệt đẹp và hàng trăm siêu xe."
  },
  {
    title: "Call of Duty: Modern Warfare III",
    price: 950000,
    category: "Shooter",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2519060/header.jpg",
    description: "Call of Duty Modern Warfare III mang đến chiến dịch hành động căng thẳng và chế độ multiplayer tốc độ cao."
  },
  {
    title: "Monster Hunter Wilds",
    price: 1200000,
    category: "Adventure",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2246340/header.jpg",
    description: "Monster Hunter Wilds cho phép người chơi săn những con quái vật khổng lồ trong thế giới mở với hệ sinh thái sống động."
  },
  {
    title: "GTA VI",
    price: 1500000,
    category: "Open World",
    image: "https://cdn-media.sforum.vn/storage/app/media/THANHAN/gta-6-khi-nao-ra-mat.jpeg",
    description: "Grand Theft Auto VI đưa người chơi đến thành phố Vice City hiện đại với thế giới mở cực lớn, hệ thống tội phạm và nhiệm vụ phong phú."
  },
  {
    title: "Black Myth: Wukong",
    price: 890000,
    category: "Action",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg",
    description: "Black Myth: Wukong là game hành động nhập vai lấy cảm hứng từ tiểu thuyết Tây Du Ký. Người chơi vào vai Tôn Ngộ Không chiến đấu với nhiều yêu quái và boss khổng lồ trong thế giới fantasy tuyệt đẹp."
  },    
  {
    title: "Assassin's Creed Mirage",
    price: 850000,
    category: "Action",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/3035570/header.jpg",
    description: "Assassin's Creed Mirage đưa người chơi quay trở lại phong cách stealth, parkour và ám sát cổ điển trong bối cảnh Baghdad đầy bí ẩn."
  },
  {
    title: "Red Dead Redemption 2",
    price: 850000,
    category: "Open World",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    description: "Red Dead Redemption 2 là game thế giới mở miền viễn tây với cốt truyện sâu sắc, nhân vật ấn tượng và thế giới sống động."
  },
  {
    title: "Cyberpunk 2077",
    price: 750000,
    category: "RPG",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    description: "Cyberpunk 2077 là game nhập vai thế giới mở lấy bối cảnh Night City, nơi công nghệ cao và tội phạm song hành."
  },
  {
    title: "Hogwarts Legacy",
    price: 900000,
    category: "Adventure",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg",
    description: "Hogwarts Legacy là game nhập vai thế giới mở lấy bối cảnh trường Hogwarts, cho phép người chơi sống như một phù thủy thực thụ."
  },
  {
    title: "Starfield",
    price: 950000,
    category: "Sci-Fi",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1716740/header.jpg",
    description: "Starfield là game RPG khoa học viễn tưởng nơi người chơi khám phá hàng loạt hành tinh, phiêu lưu và xây dựng câu chuyện riêng."
  },
  {
    title: "Resident Evil 4 Remake",
    price: 850000,
    category: "Horror",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg",
    description: "Resident Evil 4 Remake tái hiện lại tựa game kinh điển với đồ họa hiện đại, gameplay cải tiến và không khí kinh dị căng thẳng."
  }
];

async function seedDatabase() {
  try {
    const existingGames = await Game.find({}, "title");
    const existingTitles = new Set(existingGames.map((game) => game.title));

    const gamesToInsert = sampleGames.filter(
      (game) => !existingTitles.has(game.title)
    );

    if (gamesToInsert.length > 0) {
      await Game.insertMany(gamesToInsert);
      console.log(`Seeded ${gamesToInsert.length} new game(s)`);
    } else {
      console.log("All sample games already exist, skip seeding games");
    }

    let adminUser = await User.findOne({ email: "admin@gmail.com" });

    if (!adminUser) {
      const hashedPassword = await bcrypt.hash("admin123", 10);

      adminUser = await User.create({
        username: "admin",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin",
        wishlist: [],
      });

      console.log("Seeded admin user");
      console.log("Admin account: admin@gmail.com / admin123");
    } else {
      let shouldSave = false;

      if (adminUser.role !== "admin") {
        adminUser.role = "admin";
        shouldSave = true;
      }

      if (!Array.isArray(adminUser.wishlist)) {
        adminUser.wishlist = [];
        shouldSave = true;
      }

      if (shouldSave) {
        await adminUser.save();
        console.log("Updated existing admin user");
      } else {
        console.log("Admin user already exists, skip seeding user");
      }
    }
  } catch (error) {
    console.log("Seed error:", error.message);
  }
}

module.exports = seedDatabase;