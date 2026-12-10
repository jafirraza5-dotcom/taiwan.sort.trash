export type Item = {
  name: string;
  category: string;
  materialCode: string;
  bin: string;
  prepSteps: string[];
  ecoSwap: string;
  affiliateUrl?: string;
};

const parseSteps = (steps: string): string[] =>
  steps.replace(/^\d+\.\s*/, '').split(/\s*\d+\.\s*/).filter(Boolean);

const raw = `Item Name,Category,Material Code,Taiwan Bin,Prep Steps,Eco Swap
"Mineral Water Bottle (礦泉水寶特瓶)",Plastic,#1 PET,"Plastic Containers (塑膠容器)","1. Empty liquid. 2. Rinse lightly. 3. Flatten bottle with cap attached.","Carry a reusable stainless steel or glass water bottle."
"Hand-Shaken Boba Plastic Cup (手搖飲塑膠杯)",Plastic,#5 PP,"Plastic Containers (塑膠容器)","1. Peel off plastic sealing film (put film in General Trash). 2. Rinse cup. 3. Stack.","Bring an eco-cup to get an NT$5 discount at drink shops."
"Boba Cup Sealing Film (飲料封口膜)",Plastic,Composite Plastic,"General Trash (一般垃圾)","1. Peel completely off the cup rim. 2. Do not put in recycling.","Use a reusable tumbler with a fitted lid."
"Plastic Drinking Straw (塑膠吸管)",Plastic,#5 PP,"General Trash (一般垃圾)","1. Throw directly into General Trash (too small for sorting machines).","Use a washable silicone, glass, or stainless steel straw."
"Fresh Milk Jug (鮮奶塑膠瓶)",Plastic,#2 HDPE,"Plastic Containers (塑膠容器)","1. Rinse out milk residue to prevent odor. 2. Flatten and keep cap on.","Buy larger family-size jugs instead of multiple small bottles."
"Shampoo / Body Wash Bottle (洗髮精/沐浴乳瓶)",Plastic,#2 HDPE / #5 PP,"Plastic Containers (塑膠容器)","1. Remove spring pump head (put pump in General Trash). 2. Rinse bottle.","Switch to solid shampoo bars or refill stations."
"Yakult / Probiotic Drink Bottle (養樂多瓶)",Plastic,#6 PS,"Plastic Containers (塑膠容器)","1. Peel off aluminum foil lid (General Trash). 2. Rinse bottle.","Buy yogurt in larger reusable or recyclable tubs."
"Clear Plastic Egg Carton (透明塑膠蛋盒)",Plastic,#1 PET / #6 PS,"Plastic Containers (塑膠容器)","1. Wipe off any broken egg residue. 2. Nest or stack neatly.","Buy loose eggs at traditional markets using a reusable egg box."
"Clean Shopping Plastic Bag (乾淨塑膠提袋)",Plastic,#2 HDPE / #4 LDPE,"Clean Plastic Bags (乾淨塑膠袋)","1. Must be completely clean, dry, and free of oil or food. 2. Tie together.","Keep a foldable cloth tote bag in your backpack or scooter."
"Greasy / Food-Stained Plastic Bag (油漬塑膠袋)",Plastic,#2 HDPE / #4 LDPE,"General Trash (一般垃圾)","1. Cannot be recycled once stained with soup or oil; use as a small trash liner.","Bring a reusable silicone food pouch or tiffin box for takeout."
"Ziplock / Freezer Bag (夾鏈袋)",Plastic,#4 LDPE,"Clean Plastic Bags (乾淨塑膠袋)","1. Wash and dry thoroughly if clean; put in General Trash if greasy.","Switch to washable silicone stasher bags."
"Bubble Wrap / Air Pillows (氣泡紙/防撞氣墊)",Plastic,#4 LDPE,"Clean Plastic Bags (乾淨塑膠袋)","1. Pop air pillows to flatten. 2. Remove shipping labels and tape.","Reuse bubble wrap when mailing packages or use crumpled kraft paper."
"Potato Chip / Snack Foil Bag (餅乾零食鋁箔袋)",Plastic,Composite Multi-Layer,"General Trash (一般垃圾)","1. Multi-layer plastic-aluminum film cannot be separated; discard in General Trash.","Buy snacks in bulk or recyclable single-material containers."
"Instant Noodle Plastic Wrapper (泡麵塑膠外包裝)",Plastic,Composite Plastic,"General Trash (一般垃圾)","1. Discard outer wrapper and seasoning packets in General Trash.","Cook dried noodles from bulk paper-wrapped bundles."
"Detergent Refill Pouch (洗衣精補充包)",Plastic,Composite Multi-Layer,"General Trash (一般垃圾)","1. Empty completely; multi-layer pouches go into General Trash.","Use zero-waste laundry detergent refill stations."
"Plastic Bento / Takeout Box (塑膠便當盒/餐盒)",Plastic,#5 PP,"Plastic Containers (塑膠容器)","1. Empty food scraps into Food Waste. 2. Wipe grease or rinse lightly. 3. Stack.","Dine in or bring your own stainless steel lunchbox."
"Styrofoam Cushioning Block (緩衝保麗龍)",Plastic,#6 EPS,"Styrofoam (保麗龍)","1. Remove all tape, stickers, and dirt. 2. Keep intact (do not break into beads).","Choose brands shipping with molded paper pulp instead of foam."
"Dirty / Fish-Stained Styrofoam Box (髒污保麗龍箱)",Plastic,#6 EPS,"General Trash (一般垃圾)","1. Foam stained with seafood blood, soil, or grease goes into General Trash.","Use an insulated cooler bag when shopping at wet markets."
"Transparent Food Cling Wrap (保鮮膜)",Plastic,#3 PVC / #4 LDPE,"General Trash (一般垃圾)","1. Dispose in General Trash (causes machinery tangling).","Cover bowls with reusable silicone stretch lids or beeswax wraps."
"Plastic Spoon / Fork (免洗塑膠湯匙/叉子)",Plastic,#5 PP / #6 PS,"Other Plastics (其他塑膠類)","1. Wipe off food residue. 2. Separate from bottles (check local city rule).","Carry a compact travel cutlery set."
"Dishwashing Liquid Bottle (洗碗精瓶)",Plastic,#1 PET / #2 HDPE,"Plastic Containers (塑膠容器)","1. Rinse out remaining soap suds. 2. Flatten before binning.","Use solid dish soap blocks with a bamboo brush."
"Soy Sauce / Cooking Oil Bottle (醬油/沙拉油瓶)",Plastic,#1 PET,"Plastic Containers (塑膠容器)","1. Drain completely; wipe heavy oil with a used napkin before recycling.","Buy large glass bottles and decant into a kitchen cruet."
"Blister Pill Pack (藥品鋁箔塑膠泡殼)",Plastic,Composite PVC+Alu,"General Trash (一般垃圾)","1. Empty pills; mixed plastic-aluminum blister sheets go in General Trash.","Ask pharmacies for larger bottle dispenses for chronic medications."
"Plastic Clothes Hanger (塑膠衣架)",Plastic,#5 PP / #6 PS,"Other Plastics (其他塑膠類)","1. Remove metal hook if detachable; recycle intact plastic body.","Choose durable wooden or stainless steel hangers."
"Melamine Bowl / Plate (美耐皿餐具)",Plastic,#7 Other (Melamine),"General Trash (一般垃圾)","1. Thermoset plastic cannot be melted down; put in General Trash.","Use ceramic, glass, or 304 stainless steel tableware."
"PLA Compostable Cold Cup (PLA生物可分解杯)",Plastic,#7 PLA,"General Trash (一般垃圾)","1. Taiwan lacks industrial composting for PLA; do not mix with #1-#6 plastics.","Use a reusable cup instead of single-use bioplastics."
"Plastic Bottle Cap (塑膠瓶蓋)",Plastic,#2 HDPE / #5 PP,"Plastic Containers (塑膠容器)","1. Keep screwed onto the rinsed, flattened bottle so small caps are not lost.","Keep bottle and cap together to ensure both get recovered."
"Paper Bento / Lunch Box (紙便當盒)",Paper,PE-Coated Paper,"Paper Containers (廢紙容器)","1. Empty leftovers into Food Waste. 2. Wipe grease or rinse. 3. Flatten and stack.","Bring a reusable glass or metal container for bento pickup."
"Paper Coffee / Boba Cup (紙咖啡杯/飲料紙杯)",Paper,PE-Coated Paper,"Paper Containers (廢紙容器)","1. Remove plastic lid and sleeve. 2. Rinse drink residue. 3. Stack with paper containers.","Bring a personal insulated coffee tumbler."
"Paper Cup Cardboard Sleeve (咖啡杯隔熱紙套)",Paper,Corrugated Paper,"Plain Waste Paper (一般紙類)","1. Slide off the cup; recycle separately with plain cardboard and paper.","Use a double-walled tumbler or reusable fabric cup sleeve."
"Tetra Pak / Aluminum Foil Drink Box (鋁箔包)",Paper,Paper+PE+Aluminum,"Paper Containers (廢紙容器)","1. Push straw inside or discard straw in General Trash. 2. Rinse and flatten.","Buy beverages in larger bottles or brew tea/coffee at home."
"Gable-Top Milk / Juice Carton (新鮮屋紙盒)",Paper,PE-Coated Paper,"Paper Containers (廢紙容器)","1. Rinse inside thoroughly. 2. Unfold top and flatten completely.","Purchase milk in large #2 HDPE jugs or returnable glass bottles."
"Paper Instant Noodle Bowl (泡麵紙碗)",Paper,PE-Coated Paper,"Paper Containers (廢紙容器)","1. Pour soup/noodles into Food Waste. 2. Wipe oil with tissue and rinse.","Cook packet noodles in a regular ceramic bowl."
"Corrugated Cardboard Shipping Box (瓦楞紙箱)",Paper,Kraft Cardboard,"Plain Waste Paper (一般紙類)","1. Remove plastic packing tape and shipping labels. 2. Flatten and tie in bundles.","Reuse sturdy boxes for storage or moving."
"Newspaper & Flyers (報紙與廣告傳單)",Paper,Uncoated Paper,"Plain Waste Paper (一般紙類)","1. Remove any plastic wrappers. 2. Stack flat and tie with string.","Read news digitally and put a 'No Flyers' sticker on your mailbox."
"Magazines & Books (雜誌與舊書)",Paper,Coated/Uncoated Paper,"Plain Waste Paper (一般紙類)","1. Remove plastic covers or CD inserts. 2. Stack neatly and tie.","Borrow books/magazines from local public libraries or use an e-reader."
"Thermal Paper E-Invoice / Receipt (電子發票/感熱紙)",Paper,Thermal Chemical Paper,"General Trash (一般垃圾)","1. Contains chemical coating (BPA/BPS); never mix with recyclable paper.","Save invoices digitally using the Taiwan Cloud Invoice barcode (載具)."
"Traditional Paper Receipt (傳統長條收銀機發票)",Paper,Uncoated Paper,"Plain Waste Paper (一般紙類)","1. Only older non-glossy paper receipts are recyclable; remove staples.","Switch to mobile carrier cloud invoices (手機條碼載具)."
"Paper Shopping Bag (紙提袋)",Paper,Kraft / Coated Paper,"Plain Waste Paper (一般紙類)","1. Remove cotton/nylon rope handles (put handles in General Trash). 2. Flatten.","Reuse paper bags multiple times or carry a cloth bag."
"Greasy Pizza Box (沾油漬披薩盒)",Paper,Corrugated Cardboard,"General Trash (一般垃圾)","1. Tear off clean lid to recycle in Plain Waste Paper; put oil-soaked bottom in General Trash.","Line pizza boxes with parchment or dine in."
"Used Tissue / Paper Napkin (使用過的衛生紙/餐巾紙)",Paper,Tissue Fiber,"General Trash (一般垃圾)","1. Short fibers and hygiene contamination; dispose in General Trash (or flush toilet paper if labeled).","Carry a reusable cotton handkerchief."
"Parchment / Baking Paper (烘焙紙/防油紙)",Paper,Silicone-Coated Paper,"General Trash (一般垃圾)","1. Silicone coating prevents pulping; discard in General Trash.","Use reusable silicone baking mats."
"Paper Egg Tray (紙漿蛋盒)",Paper,Molded Pulp,"Plain Waste Paper (一般紙類)","1. Keep dry and free of raw egg spills. 2. Stack together.","Return clean pulp trays to local market egg vendors."
"Office A4 Printer Paper (影印紙)",Paper,Uncoated Paper,"Plain Waste Paper (一般紙類)","1. Remove staples and plastic binding clips. 2. Stack flat.","Print double-sided and use scrap backs for scratch notes."
"Envelope with Plastic Window (開窗信封)",Paper,Paper + Plastic Film,"Plain Waste Paper (一般紙類)","1. Peel out the clear plastic address window (put film in General Trash) before recycling paper.","Switch bank and utility bills to e-statements."
"Sticky Notes / Post-its (便利貼)",Paper,Adhesive Paper,"General Trash (一般垃圾)","1. Glue strips contaminate paper pulp; put in General Trash.","Use digital note apps or reusable erasable boards."
"Bubble Mailer Envelope (氣泡破壞袋/牛皮氣泡信封)",Paper,Kraft + Bubble Wrap,"General Trash (一般垃圾)","1. Fused paper and plastic bubble lining cannot be separated; put in General Trash.","Ship items in plain recyclable cardboard boxes with paper padding."
"Round Paper Tea / Snack Canister (茶葉紙罐)",Paper,Cardboard + Metal Rim,"Plain Waste Paper (一般紙類)","1. Remove plastic lid and metal bottom/rim if detachable; recycle paper body.","Refill existing tea tins with loose-leaf tea pouches."
"Joss Paper / Ghost Money (金紙/銀紙)",Paper,Bamboo Paper + Foil,"General Trash (一般垃圾)","1. Never mix with recyclables; follow local temple centralized burning programs.","Use eco-friendly centralized temple burning services."
"Shredded Paper (碎紙機紙條)",Paper,Uncoated Paper,"Plain Waste Paper (一般紙類)","1. Bag shredded strips inside a clear bag or paper envelope so they do not blow away.","Limit printing to essential documents only."
"Leftover Rice / Vegetables / Fruit Pulp (剩飯/剩菜/果肉)",Kitchen Waste,Organic Food,"Food Waste - Pig Feed (養豬廚餘)","1. Drain soup and oil completely. 2. Remove toothpicks, rubber bands, and napkins.","Cook portioned meals and store leftovers in glass containers."
"Hard Fruit Peels - Pineapple / Durian / Banana (鳳梨皮/榴槤殼/香蕉皮)",Kitchen Waste,Fibrous Organic,"Food Waste - Compost (堆肥廚餘)","1. Separate thick peels and husks from soft cooked leftovers (check local city split).","Use fruit peels to make homemade eco-enzyme cleaner."
"Coffee Grounds & Loose Tea Leaves (咖啡渣/茶葉渣)",Kitchen Waste,Organic Compost,"Food Waste - Compost (堆肥廚餘)","1. Drain excess water; never include plastic-mesh tea bags.","Dry coffee grounds to use as a natural fridge deodorizer."
"Eggshells (蛋殼)",Kitchen Waste,Calcium Organic,"Food Waste - Compost (堆肥廚餘)","1. Crush lightly and keep free of plastic carton bits.","Crush dried eggshells as natural garden fertilizer."
"Hard Bones - Pork / Chicken / Fish Bones (大骨/雞骨/魚骨)",Kitchen Waste,Hard Organic,"General Trash (一般垃圾)","1. Too hard for composting and pig feed machines; dispose in General Trash (some cities allow in compost—check local rule).","Simmer bones into homemade stock before discarding."
"Clam / Oyster / Crab Shells (蛤蜊殼/牡蠣殼/螃蟹殼)",Kitchen Waste,Hard Shell,"General Trash (一般垃圾)","1. Rinse lightly to reduce odor and put in General Trash (cannot be digested by livestock).","Compost crushed oyster shells only if your district specifically collects shells."
"Corn Cobs & Bamboo Shoots Husks (玉米芯/竹筍殼)",Kitchen Waste,Fibrous Organic,"Food Waste - Compost (堆肥廚餘)","1. Separate from soft pig-feed leftovers into compost food waste.","Use corn cobs to enrich vegetable broth before discarding."
"Used Cooking Oil (廢食用油)",Kitchen Waste,Liquid Lipid,"Waste Cooking Oil (廢食用油)","1. Cool completely and pour into a sealed plastic bottle. 2. Hand separately to the recycling truck.","Reuse lightly used frying oil once after straining, or make handmade soap."
"Expired Canned Food (過期罐頭食品)",Kitchen Waste,Mixed Food + Metal,"Food Waste + Metal Containers (廚餘+金屬類)","1. Open can and empty food into Food Waste. 2. Rinse metal tin and put in Metal Recycling.","Rotate pantry items using First-In, First-Out labels."
"Plastic-Mesh Pyramid Tea Bag (立體塑膠茶包)",Kitchen Waste,Nylon / PET Mesh,"General Trash (一般垃圾)","1. Empty wet tea leaves into Compost Food Waste; put empty synthetic bag in General Trash.","Brew loose-leaf tea in a stainless steel infuser."
"Smartphone / Old Cell Phone (廢手機)",Electronics,Lithium + Circuit Board,"3C Electronics / Convenience Store (廢資訊物品/超商回收)","1. Back up and factory-reset data. 2. Bring to 7-Eleven, FamilyMart, or recycling truck for store credit.","Trade in working phones or pass them to family members."
"Laptop / Tablet Computer (廢筆記型電腦/平板)",Electronics,Mixed Metals + Battery,"3C Electronics / Convenience Store (廢資訊物品/超商回收)","1. Wipe personal data. 2. Hand intact device to recycling truck or 7-Eleven/FamilyMart collection.","Upgrade RAM/SSD to extend laptop lifespan before replacing."
"Charging Cable / USB Cord (充電線/傳輸線)",Electronics,Copper + PVC Jacket,"Other Electronics / Small Appliances (廢資訊物品/小家電)","1. Coil and tie neatly; hand to municipal recycling truck (not accepted at convenience store cash-back).","Buy braided nylon cables with reinforced connectors."
"USB Wall Charger / Power Adapter (豆腐頭/電源供應器)",Electronics,Circuit Board + Plastic,"Small Appliances / Electronics (小家電/廢資訊物品)","1. Keep intact without smashing; place in Small Electronics recycling.","Use one multi-port GaN charger instead of separate bricks for every device."
"Wired / Bluetooth Earphones (有線/藍牙耳機)",Electronics,Mixed Plastic + Mini Battery,"Small Appliances / Electronics (小家電/廢資訊物品)","1. If charging case has a lithium battery, keep closed and hand to recycling truck.","Choose earphones with replaceable ear tips and durable cables."
"Broken Electric Kettle / Hair Dryer (壞掉的快煮壺/吹風機)",Electronics,Metal + Heating Coil + Plastic,"Small Appliances (廢小家電)","1. Coil power cord; hand directly to municipal recycling truck crew.","Check local repair cafes or manufacturer repair centers first."
"LED Light Bulb / Tube (LED燈泡/燈管)",Electronics,Glass + Electronic Driver,"Lighting Tubes & Bulbs (廢照明光源)","1. Wrap in newspaper or original cardboard sleeve so glass does not shatter.","Switch to high-efficiency long-life LED bulbs."
"Compact Fluorescent Tube / CFL (省電燈泡/日光燈管)",Electronics,Glass + Mercury Vapor,"Lighting Tubes & Bulbs (廢照明光源)","1. Handle carefully without breaking; hand separately to recycling truck (contains mercury).","Replace old fluorescent tubes with mercury-free LED tubes."
"Computer Mouse / Keyboard (滑鼠/鍵盤)",Electronics,ABS Plastic + Circuit,"3C Electronics (廢資訊物品)","1. Remove AA/AAA dry batteries first (bin batteries separately). 2. Recycle device in 3C bin.","Use rechargeable wireless peripherals to cut battery and cable waste."
"Broken Electric Fan (壞掉的電風扇)",Electronics,Motor + Metal + Plastic,"Small Appliances (廢小家電)","1. Keep intact (do not strip motor); hand directly to municipal recycling truck.","Clean fan motor dust regularly to prevent burnout."
"Glass Skincare Serum / Toner Bottle (玻璃精華液/化妝水瓶)",Cosmetics,Glass + Dropper,"Glass Containers (玻璃容器)","1. Remove rubber/plastic dropper bulb (General Trash). 2. Rinse glass bottle.","Buy skincare refills or brands with in-store empty-bottle takeback programs."
"Plastic Lotion / Cleanser Tube (洗面乳/乳液軟管)",Cosmetics,Mixed PE/PP Tube,"Plastic Containers (塑膠容器)","1. Cut open tube, wipe or rinse out remaining cream, and recycle clean plastic tube.","Switch to solid facial cleansing bars."
"Lipstick / Lip Balm Tube (口紅/護唇膏管)",Cosmetics,Mixed ABS + Metal Spring,"General Trash (一般垃圾)","1. Multi-material twist mechanisms cannot be separated; dispose in General Trash.","Choose refillable metal lipstick cases."
"Compact Cushion Foundation Case (氣墊粉餅盒)",Cosmetics,Mixed Plastic + Mirror + Sponge,"General Trash (一般垃圾)","1. Contains glued mirror, sponge, and mixed plastics; put in General Trash unless brand takes back.","Buy cushion refill pods instead of whole new compact cases."
"Sheet Face Mask & Foil Pouch (片狀面膜與鋁箔包裝袋)",Cosmetics,Non-Woven Fiber + Foil,"General Trash (一般垃圾)","1. Both used fiber sheet and aluminum-plastic sachet go into General Trash.","Use wash-off clay or gel masks from a recyclable glass jar."
"Aerosol Hair Spray / Deodorant Can (定型液/防曬噴霧鐵罐)",Cosmetics,Pressurized Metal,"High-Pressure Containers (高壓容器)","1. Ensure completely empty outdoors away from flame. 2. Do NOT puncture; hand separately to truck.","Switch to pump-spray mists or solid stick deodorants."
"Nail Polish Glass Bottle (指甲油玻璃瓶)",Cosmetics,Glass + Solvent Residue,"General Trash (一般垃圾)","1. Dried chemical lacquer contaminates glass furnaces; wrap securely in General Trash.","Use peel-off water-based nail polish."
"Plastic Toothbrush (塑膠牙刷)",Cosmetics,Mixed Nylon + PP,"General Trash (一般垃圾)","1. Mixed bristles and handle go in General Trash (or repurpose for scrubbing bathroom grout).","Use a toothbrush with a replaceable head or compostable bamboo handle."
"Dental Floss Pick / Interdental Brush (牙線棒/牙間刷)",Cosmetics,Plastic + Nylon Thread,"General Trash (一般垃圾)","1. Hygienic mixed-material waste; dispose directly in General Trash.","Use spool dental floss in a refillable glass dispenser."
"Cotton Swabs & Makeup Pads (棉花棒/卸妝棉)",Cosmetics,Cotton + Paper/Plastic Stick,"General Trash (一般垃圾)","1. Contaminated with personal hygiene residue; dispose in General Trash.","Switch to washable reusable bamboo-cotton makeup remover pads."
"E-Commerce Kraft Shipping Box with Tape (網購紙箱)",Packaging,Corrugated Cardboard,"Plain Waste Paper (一般紙類)","1. Peel off plastic packing tape and thermal shipping label (put both in General Trash). 2. Flatten box.","Select original-box shipping (原箱出貨) or Taiwan circular shipping boxes (循環箱) at checkout."
"Plastic E-Commerce Courier Mailer Bag (網購塑膠破壞袋)",Packaging,LDPE Film + Adhesive,"General Trash (一般垃圾)","1. Glue strip and thermal sticker cannot be removed cleanly; discard in General Trash.","Choose convenience store pickup in reusable circulation bags when offered."
"Air Column Inflatable Cushion Roll (氣柱袋緩衝材)",Packaging,LDPE / Nylon Multi-Layer,"General Trash (一般垃圾)","1. Puncture to deflate; multi-layer barrier film goes into General Trash.","Reuse air columns when shipping fragile items or pad with shredded newspaper."
"EPE Pearl Foam Sheet / Block (EPE珍珠棉/舒美布)",Packaging,Expanded Polyethylene,"Clean Plastic Bags / Foam (乾淨塑膠袋/發泡塑膠)","1. Remove all tape and labels; keep clean and bundle (check local city rule vs. EPS Styrofoam).","Save EPE sheets to wrap fragile dishes during moves."
"Paper Honeycomb Cushion Wrap (蜂巢緩衝包裝紙)",Packaging,Kraft Paper,"Plain Waste Paper (一般紙類)","1. Keep dry and free of plastic tape; flatten and recycle with Plain Waste Paper.","Reuse honeycomb paper for gift wrapping or shipping."
"Thermal Shipping Waybill Sticker (超商寄件熱感應貼紙)",Packaging,Thermal Paper + Glue,"General Trash (一般垃圾)","1. Peel off shipping box before recycling cardboard; put sticker in General Trash.","Use paperless convenience-store kiosk codes where available."
"Fruit Foam Mesh Net Sleeve (水果白色發泡網套)",Packaging,EPE Foam,"Clean Plastic Bags / Foam (乾淨塑膠袋/發泡塑膠)","1. Keep clean and dry; bundle together (or discard in General Trash if dirty).","Reuse fruit foam nets under soap bars as a draining soap saver."
"Silica Gel Desiccant Packet (食品乾燥劑/脫氧劑)",Packaging,Silica / Iron Powder + Film,"General Trash (一般垃圾)","1. Do not tear open; throw whole packet into General Trash.","Reuse dry silica packets inside camera bags or shoe boxes to prevent moisture."
"Plastic Zip Tie / Bread Bag Clip (束線帶/吐司塑膠夾)",Packaging,Nylon / #6 PS,"General Trash (一般垃圾)","1. Too small for sorting lines; put in General Trash (or reuse to seal snack bags).","Use reusable silicone twist ties or wooden clothespins."
"Metal Biscuit / Tea Tin Can (餅乾鐵盒/金屬茶葉罐)",Packaging,Tinplate Steel,"Metal Containers (金屬容器)","1. Wipe out crumbs; keep lid with tin and place in Metal Recycling.","Repurpose sturdy tins for sewing kits, cables, or stationery."
"AA / AAA Alkaline Dry Battery (1至4號乾電池)",Batteries,Zinc-Manganese,"Dry Batteries (廢乾電池)","1. Store in a dry container; bring to 7-Eleven, FamilyMart, PX Mart, or recycling truck for rewards.","Switch to rechargeable NiMH batteries (e.g., Eneloop)."
"Button Cell Coin Battery (鈕扣型電池)",Batteries,Lithium / Silver Oxide,"Dry Batteries (廢乾電池)","1. Tape both flat sides with clear tape to prevent short-circuit fires; drop at convenience store battery bin.","Choose solar-powered calculators and watches."
"Rechargeable Power Bank (行動電源)",Batteries,Lithium-Ion Pack,"Dry Batteries / Lithium Batteries (廢乾電池/鋰電池)","1. Never put in General Trash (fire hazard in garbage trucks); tape terminals and hand to store or truck.","Buy high-durability power banks and avoid leaving them in hot scooters."
"Swollen / Damaged Lithium Battery (膨脹鋰電池)",Batteries,Lithium-Ion,"Dry Batteries - Isolated (廢乾電池-單獨存放)","1. Do NOT puncture or squeeze; place in a non-conductive container and hand directly to recycling truck crew.","Unplug devices once fully charged to prevent battery swelling."
"9V Square Battery (9V方形電池)",Batteries,Alkaline / Lithium,"Dry Batteries (廢乾電池)","1. Cover both top terminals with electrical or scotch tape to prevent sparks; recycle at convenience stores.","Use rechargeable 9V lithium batteries for smoke detectors and mics."
"Vape / E-Cigarette Disposable Device (拋棄式電子煙)",Batteries,Lithium Battery + Plastic,"Dry Batteries - Hazardous (廢乾電池/特殊回收)","1. Contains non-removable lithium battery; never throw in trash—hand to municipal recycling truck.","Avoid disposable vapes; note that e-cigarettes are strictly regulated in Taiwan."
"Cordless Vacuum / Drill Battery Pack (吸塵器/電動工具電池組)",Batteries,Lithium-Ion Pack,"Dry Batteries (廢乾電池)","1. Detach battery pack from appliance; tape metal contacts and hand to recycling truck.","Choose brands with standardized cross-tool battery platforms."
"Solar Garden Light Battery (太陽能燈內建充電電池)",Batteries,NiMH / LiFePO4,"Dry Batteries (廢乾電池)","1. Unscrew battery compartment, remove cell, and recycle separately from plastic lamp housing.","Replace only the rechargeable cell instead of throwing away the whole light."
"Car / Scooter Lead-Acid Battery (汽機車鉛酸電瓶)",Batteries,Lead + Sulfuric Acid,"Lead-Acid Batteries (廢鉛蓄電池)","1. Keep upright so acid does not leak; return to scooter repair shop or hand to municipal recycling truck.","Have scooter shops test voltage during oil changes to extend battery life."
"UPS Uninterruptible Power Supply Battery (不斷電系統電池)",Batteries,Sealed Lead-Acid,"Lead-Acid Batteries (廢鉛蓄電池)","1. Heavy sealed battery; bring to electronics recycling station or hand separately to recycling truck.","Replace internal UPS battery cartridge rather than buying a whole new unit."`;

type CsvRow = {
  'Item Name': string;
  'Category': string;
  'Material Code': string;
  'Taiwan Bin': string;
  'Prep Steps': string;
  'Eco Swap': string;
};

function parseCsv(text: string): CsvRow[] {
  const lines = text.split('\n');
  const headers = lines[0].split(',').map((h) => h.trim());
  const rows: CsvRow[] = [];

  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    const fields: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        fields.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    fields.push(cur.trim());
    if (fields.length !== headers.length) continue;
    const row = {} as CsvRow;
    headers.forEach((h, i) => {
      row[h as keyof CsvRow] = fields[i];
    });
    rows.push(row);
  }
  return rows;
}

export const items: Item[] = parseCsv(raw).map((r) => ({
  name: r['Item Name'],
  category: r['Category'],
  materialCode: r['Material Code'],
  bin: r['Taiwan Bin'],
  prepSteps: parseSteps(r['Prep Steps']),
  ecoSwap: r['Eco Swap'],
}));
