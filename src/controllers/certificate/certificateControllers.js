import { Certificate } from "../../models/Certificate.js";

// info - all data string type
//  addCertificate ->
//  route ->post : /api/v1/certificate/add
// data format->
//  certificate_name,
//       certificate_no,
//       branch,
//       remainder_date,
//       renewal_date,

//  get All Certificate ->
//  route ->get : /api/v1/certificate/

//  update Certificate ->
//  route ->patch : /api/v1/certificate/id
// data format for update->
//  certificate_name,
//       certificate_no,
//       branch,
//       remainder_date,
//       renewal_date,

//  delete Certificate ->
//  route ->delete : /api/v1/certificate/id

const addCertificate = async (req, res) => {
  try {
    // certificate data
    const {
      certificate_name,
      certificate_no,
      branch,
      remainder_date,
      renewal_date,
    } = req.body;

    // validation

    if (
      !certificate_name?.trim() ||
      !certificate_no?.trim() ||
      !branch?.trim() ||
      !remainder_date?.trim() ||
      !renewal_date?.trim()
    ) {
      return res.status(400).json({
        status: false,
        message: "Please fill all the required fields",
      });
    }

    //check if already present

    const existingCertificate = await Certificate.findOne({
      certificate_no,
    });

    if (existingCertificate) {
      return res
        .status(400)
        .json({ success: false, message: "Certificate already exists." });
    }

    // add certificate

    const result = await Certificate.create({
      certificate_name,
      certificate_no,
      branch,
      remainder_date,
      renewal_date,
    });

    if (!result) {
      return res
        .status(400)
        .json({ success: false, message: "Certificate not added" });
    }

    res.status(200).json({
      success: true,
      message: "Certificate added successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const getAllCertificates = async (req, res) => {
  try {
    const result = await Certificate.find({});
    if (!result) {
      return res
        .status(400)
        .json({ success: false, message: "No certificates found" });
    }
    return res.status(200).json({
      success: true,
      message: "Certificates retrieved successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const updateCertificate = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = req.body;
    if (!updateData) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid request" });
    }

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid certificate id" });
    }

    //check if the certificate id already exists

    if (updateData?.certificate_no) {
      const existingCertificate = await Certificate.findOne({
        certificate_no: updateData.certificate_no,
      });

      if (existingCertificate) {
        return res.status(400).json({
          success: false,
          message: "Certificate number already exists",
        });
      }
    }

    const update = await Certificate.findByIdAndUpdate(
      id,
      {
        $set: updateData,
      },
      {
        new: true,
      }
    );

    if (!update) {
      return res
        .status(400)
        .json({ success: false, message: "Certificate not found" });
    }

    res.status(200).json({
      success: true,
      message: "Certificate updated successfully",
      data: update,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const deleteCertificate = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid certificate id" });
    }

    const del = await Certificate.findByIdAndDelete(id);

    if (!del) {
      return res
        .status(400)
        .json({ success: false, message: "Certificate not found" });
    }

    res.status(200).json({
      success: true,
      message: "Certificate deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export {
  addCertificate,
  getAllCertificates,
  updateCertificate,
  deleteCertificate,
};
