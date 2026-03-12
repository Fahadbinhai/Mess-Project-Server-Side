const mongoose = require('mongoose');

const perMemberExpenseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    houseRent: {
        type: Number,
        required: true,
        default: 0
    },
    currentBill: {
        type: Number,
        default: 0
    },
    gasBill: {
        type: Number,
        default: 0
    },
    wifiBill: {
        type: Number,
        default: 0
    },
    dustBill: {
        type: Number,
        default: 0
    },
    maidBill: {
        type: Number,
        default: 0
    },
    otherExpenses: {
        type: Number,
        default: 0
    },
    monthlyGroceryCost: {
        type: Number,
        default: 0
    },
    dueAmount: {
        type: Number,
        default: 0
    },
    totalPaid: {
        type: Number,
        default: 0
    },
    note: {
        type: String,
        default: ""
    }

})


const fullMonthLogSchema = new mongoose.Schema({
    month: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    members: [perMemberExpenseSchema]
},
    { timestamps: true }
)


const singleMonthLog = mongoose.model('singleMonthLog', fullMonthLogSchema);

module.exports = singleMonthLog;