const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const SubmittedPropertyRequestsSchema = new Schema(
  {
    PropertyTitle: { type: String, minlength: 3, required: true },
    PropertyTagline: { type: String, minlength: 3, required: true },
    Address: { type: String, minlength: 5, required: true },
    City: { type: String, minlength: 3, required: true },
    Price: { type: Number, min: 1000, required: true } ,
    DatePosted: { type: Date, required: true },
    Description: { type: String, minlength: 10, required: true },
    PropertyMapLocation: { type: String, required: true },

    MainImage: { type: String, required: true },
    Images: [{ type: String, required: true }],

    Bedrooms: { type: Number, required: true },
    Livingrooms: { type: Number, required: true },
    TypeOfProperty: { type: String, required: true },
    Bathrooms: { type: Number, required: true },
    TotalRooms: { type: Number, required: true },
    YearBuilt: { type: Number, min: 1800, max: new Date().getFullYear(), required: true },
    Kitchens: { type: Number, required: true },
    AreaSqFt: { type: Number, required: true },
    Owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },

    Amenities: [{ type: String, required: true }],

    Places: [{ type: String, required: true }],
    PopularTags: [{ type: String, required: true }],
    PropertyCategory: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const SubmittedPropertyRequests = mongoose.model(
  "SubmittedPropertyRequests",
  SubmittedPropertyRequestsSchema
);
module.exports = SubmittedPropertyRequests;
