// import Inventory from "../../models/inventory.js";

// const getAllItems = async (req, res) => {
//   try {
//     if (req.user.role !== "Admin" && req.user.role !== "Chef") {
//       return res.status(403).json({
//         success: false,
//         message: "Access Denied: Admins or Chefs Only",
//       });
//     }

//     const items = await Inventory.find().sort({ date: -1 });

//     res.status(200).json({ success: true, items });
//   } catch (error) {
//     console.error("Get all inventory items error:", error);
//     res.status(500).json({ success: false, message: "Server error." });
//   }
// };

// export default getAllItems;


import Inventory from "../../models/inventory.js";

const getAllItems = async (req, res) => {
  try {
    if (req.user.role !== "Admin" && req.user.role !== "Chef") {
      return res.status(403).json({
        success: false,
        message: "Access Denied: Admins or Chefs Only",
      });
    }

    const items = await Inventory.find().sort({ date: -1 });
    console.log(items);

    const formattedItems = items.map((item, index) => ({
      serial: index + 1,
      itemName: item.itemName,
      quantity: item.quantity,
      price: `₹ ${item.used}`,
    }));

    res.status(200).json({
      success: true,
      data: formattedItems,
    });
  } catch (error) {
    console.error("Get all inventory items error:", error);
    res.status(500).json({ success: false, message: "Server error." });
  }
};

export default getAllItems;
