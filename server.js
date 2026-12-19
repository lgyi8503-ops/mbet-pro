const express = require("express");
const fs = require("fs");
const path = require("path");
const os = require("os");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function getLanIp() {
 const nets = os.networkInterfaces();
 for (const name of Object.keys(nets)) {
 for (const net of nets[name]) {
 if (net.family === "IPv4" && !net.internal) return net.address;
 }
 }
 return "127.0.0.1";
}

function todayMMDDYYYY() {
 const d = new Date();
 const mm = String(d.getMonth() + 1).padStart(2, "0");
 const dd = String(d.getDate()).padStart(2, "0");
 return `${mm}/${dd}/${d.getFullYear()}`;
}

function defaultData() {
 const today = todayMMDDYYYY();
 return {
 settings: { admin_user: "1", admin_pass: "1", unit_price: 100, default_body_comm: 0, default_goal_comm: 0 },
 rounds: [
 { round_date: today, unit_price: 100 },
 { round_date: "03/19/2026", unit_price: 100 },
 { round_date: "02/19/2026", unit_price: 100 },
 ],
 teams: [
 { id: 1, en_name: "Freiburg", mm_name: "ဖရိုင်းဘတ်", net_name: "Freiburg" },
 { id: 2, en_name: "West Ham", mm_name: "ဝက်စ်ဟမ်း", net_name: "West Ham" },
 { id: 3, en_name: "Man Utd", mm_name: "မန်ယူ", net_name: "Man Utd" },
 { id: 4, en_name: "Barcelona", mm_name: "ဘာစီလိုနာ", net_name: "Barcelona" },
 { id: 5, en_name: "Getafe", mm_name: "ဟယ်တာဖေး", net_name: "Getafe" },
 { id: 6, en_name: "Arsenal", mm_name: "အာဆင်နယ်", net_name: "Arsenal" },
 { id: 7, en_name: "Liverpool", mm_name: "လီဗာပူး", net_name: "Liverpool" },
 { id: 8, en_name: "Chelsea", mm_name: "ချယ်လ်ဆီး", net_name: "Chelsea" },
 { id: 9, en_name: "Man City", mm_name: "မန်စီးတီး", net_name: "Man City" },
 { id: 10, en_name: "Real Madrid", mm_name: "ရီးရဲလ်မက်ဒရစ်", net_name: "Real Madrid" },
 ],
 agents: [
  {
    "id": 1,
    "code": "H",
    "name": "H",
    "phone": "09402603538",
    "viber": "09402603538",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 2,
    "code": "JM",
    "name": "JM",
    "phone": "0943174684",
    "viber": "0943174684",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 3,
    "code": "KL",
    "name": "KL",
    "phone": "092060127",
    "viber": "092060127",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 4,
    "code": "KLK",
    "name": "KLK",
    "phone": "09442384650",
    "viber": "09442384650",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 5,
    "code": "Myo Win",
    "name": "Myo Win",
    "phone": "09797202787",
    "viber": "09797202787",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 6,
    "code": "Shwe",
    "name": "Shwe",
    "phone": "09408673064",
    "viber": "09408673064",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 7,
    "code": "U Cho",
    "name": "U Cho",
    "phone": "09402063399",
    "viber": "09402063399",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 8,
    "code": "$CASH",
    "name": "$CASH",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 9,
    "code": "AA",
    "name": "AA",
    "phone": "09444440800",
    "viber": "09444440800",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 10,
    "code": "abm",
    "name": "abm",
    "phone": "09780181936",
    "viber": "09780181936",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 11,
    "code": "AK",
    "name": "AK",
    "phone": "09402522712",
    "viber": "09402522712",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 12,
    "code": "AKO",
    "name": "AKO",
    "phone": "09402759006",
    "viber": "09402759006",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 13,
    "code": "AKS",
    "name": "AKS",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 14,
    "code": "AL",
    "name": "AL",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 15,
    "code": "AMH",
    "name": "AMH",
    "phone": "09764442262",
    "viber": "09764442262",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 16,
    "code": "AMM",
    "name": "AMM",
    "phone": "09650758444",
    "viber": "09650758444",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 17,
    "code": "AMO",
    "name": "AMO",
    "phone": "09258970231",
    "viber": "09258970231",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 18,
    "code": "amw2",
    "name": "amw2",
    "phone": "09452968353",
    "viber": "09452968353",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 19,
    "code": "amw3",
    "name": "amw3",
    "phone": "09452968353",
    "viber": "09452968353",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 20,
    "code": "ANB",
    "name": "ANB",
    "phone": "09989009255",
    "viber": "09989009255",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 21,
    "code": "ANO",
    "name": "ANO",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 22,
    "code": "Arr Thit",
    "name": "Arr Thit",
    "phone": "095075488",
    "viber": "095075488",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 23,
    "code": "at",
    "name": "at",
    "phone": "09951718573",
    "viber": "09951718573",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 24,
    "code": "at 2",
    "name": "at 2",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 25,
    "code": "ATM",
    "name": "ATM",
    "phone": "09453445511",
    "viber": "09453445511",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 26,
    "code": "Aung Aung",
    "name": "Aung Aung",
    "phone": "09403922264",
    "viber": "09403922264",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 27,
    "code": "aung gyi",
    "name": "aung gyi",
    "phone": "09882855878",
    "viber": "09882855878",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 28,
    "code": "aung kyaw",
    "name": "aung kyaw",
    "phone": "09428024520",
    "viber": "09428024520",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 29,
    "code": "Aung Maung",
    "name": "Aung Maung",
    "phone": "09754307157",
    "viber": "09754307157",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 30,
    "code": "Aye Chan Aung",
    "name": "Aye Chan Aung",
    "phone": "09753757660",
    "viber": "09753757660",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 31,
    "code": "AZ",
    "name": "AZ",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 32,
    "code": "AZO",
    "name": "AZO",
    "phone": "09774154527",
    "viber": "09774154527",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 33,
    "code": "bb",
    "name": "bb",
    "phone": "09402791035",
    "viber": "09402791035",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 34,
    "code": "Bo Lwin",
    "name": "Bo Lwin",
    "phone": "09444027267",
    "viber": "09444027267",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 35,
    "code": "BS",
    "name": "BS",
    "phone": "09445389075",
    "viber": "09445389075",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 36,
    "code": "City",
    "name": "City",
    "phone": "09799960463",
    "viber": "09799960463",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 37,
    "code": "David",
    "name": "David",
    "phone": "09760509378",
    "viber": "09760509378",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 38,
    "code": "DJ",
    "name": "DJ",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 39,
    "code": "DKM",
    "name": "DKM",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 40,
    "code": "ek",
    "name": "ek",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 41,
    "code": "EURO",
    "name": "EURO",
    "phone": "092033537",
    "viber": "092033537",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 42,
    "code": "G",
    "name": "G",
    "phone": "09402714669",
    "viber": "09402714669",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 43,
    "code": "HA",
    "name": "HA",
    "phone": "09776790104",
    "viber": "09776790104",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 44,
    "code": "HAK",
    "name": "HAK",
    "phone": "09797152236",
    "viber": "09797152236",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 45,
    "code": "HHP",
    "name": "HHP",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 46,
    "code": "HHT",
    "name": "HHT",
    "phone": "09793303936",
    "viber": "09793303936",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 47,
    "code": "Hla Htwe",
    "name": "Hla Htwe",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 48,
    "code": "hla win naing",
    "name": "hla win naing",
    "phone": "09693318591",
    "viber": "09693318591",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 49,
    "code": "hlp",
    "name": "hlp",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 50,
    "code": "Hmh",
    "name": "Hmh",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 51,
    "code": "HMK",
    "name": "HMK",
    "phone": "09984999920",
    "viber": "09984999920",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 52,
    "code": "HMS",
    "name": "HMS",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 53,
    "code": "HMT",
    "name": "HMT",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 54,
    "code": "HT",
    "name": "HT",
    "phone": "09257136142",
    "viber": "09257136142",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 55,
    "code": "hwn",
    "name": "hwn",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 56,
    "code": "jack",
    "name": "jack",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 57,
    "code": "JarGyi",
    "name": "JarGyi",
    "phone": "09797400480",
    "viber": "09797400480",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 58,
    "code": "JJ",
    "name": "JJ",
    "phone": "09973794151",
    "viber": "09973794151",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 59,
    "code": "k k",
    "name": "k k",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 60,
    "code": "K ကော်",
    "name": "K ကော်",
    "phone": "09982706061",
    "viber": "09982706061",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 61,
    "code": "K3",
    "name": "K3",
    "phone": "09767766688",
    "viber": "09767766688",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 62,
    "code": "KAT",
    "name": "KAT",
    "phone": "09760222400",
    "viber": "09760222400",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 63,
    "code": "KCTငွေရှင်း",
    "name": "KCTငွေရှင်း",
    "phone": "09975428972",
    "viber": "09975428972",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 64,
    "code": "KF",
    "name": "KF",
    "phone": "09444026206",
    "viber": "09444026206",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 65,
    "code": "Kiss",
    "name": "Kiss",
    "phone": "09956635063",
    "viber": "09956635063",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 66,
    "code": "kkm",
    "name": "kkm",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 67,
    "code": "KM",
    "name": "KM",
    "phone": "09959799499",
    "viber": "09959799499",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 68,
    "code": "KM kpay",
    "name": "KM kpay",
    "phone": "092056644",
    "viber": "092056644",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 69,
    "code": "KMK 2",
    "name": "KMK 2",
    "phone": "09448484834",
    "viber": "09448484834",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 70,
    "code": "KMO",
    "name": "KMO",
    "phone": "09444440800",
    "viber": "09444440800",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 71,
    "code": "KMW",
    "name": "KMW",
    "phone": "09756056035",
    "viber": "09756056035",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 72,
    "code": "kmz",
    "name": "kmz",
    "phone": "09787992029",
    "viber": "09787992029",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 73,
    "code": "KNT",
    "name": "KNT",
    "phone": "09402678205",
    "viber": "09402678205",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 74,
    "code": "Ko Htay Kying",
    "name": "Ko Htay Kying",
    "phone": "09951579455",
    "viber": "09951579455",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 75,
    "code": "KO HTUN",
    "name": "KO HTUN",
    "phone": "09788133576",
    "viber": "09788133576",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 76,
    "code": "ko Htwe",
    "name": "ko Htwe",
    "phone": "09794049589",
    "viber": "09794049589",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 77,
    "code": "ko myo min htun",
    "name": "ko myo min htun",
    "phone": "09441008835",
    "viber": "09441008835",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 78,
    "code": "Ko myo2",
    "name": "Ko myo2",
    "phone": "09441344795",
    "viber": "09441344795",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 79,
    "code": "ko naung",
    "name": "ko naung",
    "phone": "09670408231",
    "viber": "09670408231",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 80,
    "code": "ko nyi 2",
    "name": "ko nyi 2",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 81,
    "code": "Ko Soe",
    "name": "Ko Soe",
    "phone": "09400300133",
    "viber": "09400300133",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 82,
    "code": "KP2",
    "name": "KP2",
    "phone": "09791981491",
    "viber": "09791981491",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 83,
    "code": "ksm",
    "name": "ksm",
    "phone": "09445220270",
    "viber": "09445220270",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 84,
    "code": "KT",
    "name": "KT",
    "phone": "09449500373",
    "viber": "09449500373",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 85,
    "code": "kyaw",
    "name": "kyaw",
    "phone": "09793977863",
    "viber": "09793977863",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 86,
    "code": "kyaw kyaw",
    "name": "kyaw kyaw",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 87,
    "code": "Kyaw Myo",
    "name": "Kyaw Myo",
    "phone": "09675178449",
    "viber": "09675178449",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 88,
    "code": "Kyaw Naing",
    "name": "Kyaw Naing",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 89,
    "code": "Kyaw Soe",
    "name": "Kyaw Soe",
    "phone": "09984514093",
    "viber": "09984514093",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 90,
    "code": "Kyaw Swar",
    "name": "Kyaw Swar",
    "phone": "09448059633",
    "viber": "09448059633",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 91,
    "code": "kyaw thu",
    "name": "kyaw thu",
    "phone": "0943209548",
    "viber": "0943209548",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 92,
    "code": "kyaw tun",
    "name": "kyaw tun",
    "phone": "09402602783",
    "viber": "09402602783",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 93,
    "code": "Kyaw Zin",
    "name": "Kyaw Zin",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 94,
    "code": "kzh",
    "name": "kzh",
    "phone": "09456590526",
    "viber": "09456590526",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 95,
    "code": "kzk",
    "name": "kzk",
    "phone": "09777742241",
    "viber": "09777742241",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 96,
    "code": "La Ka",
    "name": "La Ka",
    "phone": "09770930996",
    "viber": "09770930996",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 97,
    "code": "Lin Lin",
    "name": "Lin Lin",
    "phone": "09756230433",
    "viber": "09756230433",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 98,
    "code": "Lucky",
    "name": "Lucky",
    "phone": "09887766635",
    "viber": "09887766635",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 99,
    "code": "m",
    "name": "m",
    "phone": "09978788572",
    "viber": "09978788572",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 100,
    "code": "mc",
    "name": "mc",
    "phone": "09796009077",
    "viber": "09796009077",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 101,
    "code": "Mg Khaing",
    "name": "Mg Khaing",
    "phone": "09265201800",
    "viber": "09265201800",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 102,
    "code": "MgMg",
    "name": "MgMg",
    "phone": "09257239149",
    "viber": "09257239149",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 103,
    "code": "Min Min",
    "name": "Min Min",
    "phone": "09960378837",
    "viber": "09960378837",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 104,
    "code": "MK",
    "name": "MK",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 105,
    "code": "mkh",
    "name": "mkh",
    "phone": "09750096091",
    "viber": "09750096091",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 106,
    "code": "MM",
    "name": "MM",
    "phone": "09754748771",
    "viber": "09754748771",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 107,
    "code": "MMH",
    "name": "MMH",
    "phone": "09448880621",
    "viber": "09448880621",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 108,
    "code": "MMN",
    "name": "MMN",
    "phone": "0943013236",
    "viber": "0943013236",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 109,
    "code": "MMZ",
    "name": "MMZ",
    "phone": "09258599997",
    "viber": "09258599997",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 110,
    "code": "Moe Moe",
    "name": "Moe Moe",
    "phone": "09679054723",
    "viber": "09679054723",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 111,
    "code": "mpk2",
    "name": "mpk2",
    "phone": "09797964749",
    "viber": "09797964749",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 112,
    "code": "mt",
    "name": "mt",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 113,
    "code": "MTH",
    "name": "MTH",
    "phone": "09440028566",
    "viber": "09440028566",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 114,
    "code": "Myint Soe",
    "name": "Myint Soe",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 115,
    "code": "myo gyi",
    "name": "myo gyi",
    "phone": "09783846995",
    "viber": "09783846995",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 116,
    "code": "mzo",
    "name": "mzo",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 117,
    "code": "mzt*",
    "name": "mzt*",
    "phone": "09402687784",
    "viber": "09402687784",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 118,
    "code": "Naing",
    "name": "Naing",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 119,
    "code": "NaingAg",
    "name": "NaingAg",
    "phone": "09458462742",
    "viber": "09458462742",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 120,
    "code": "Nan a yar",
    "name": "Nan a yar",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 121,
    "code": "Nan Ag",
    "name": "Nan Ag",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 122,
    "code": "nanda",
    "name": "nanda",
    "phone": "09402522566",
    "viber": "09402522566",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 123,
    "code": "naw",
    "name": "naw",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 124,
    "code": "Nay La",
    "name": "Nay La",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 125,
    "code": "NB",
    "name": "NB",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 126,
    "code": "NNA",
    "name": "NNA",
    "phone": "09421006990",
    "viber": "09421006990",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 127,
    "code": "nzt",
    "name": "nzt",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 128,
    "code": "ok2",
    "name": "ok2",
    "phone": "09794270000",
    "viber": "09794270000",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 129,
    "code": "pauk kyi",
    "name": "pauk kyi",
    "phone": "09400411797",
    "viber": "09400411797",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 130,
    "code": "pauk sa",
    "name": "pauk sa",
    "phone": "09898941031",
    "viber": "09898941031",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 131,
    "code": "pc",
    "name": "pc",
    "phone": "09420621855",
    "viber": "09420621855",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 132,
    "code": "pg",
    "name": "pg",
    "phone": "09786759455",
    "viber": "09786759455",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 133,
    "code": "phu thit",
    "name": "phu thit",
    "phone": "09952688339",
    "viber": "09952688339",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 134,
    "code": "Phyo Nyi",
    "name": "Phyo Nyi",
    "phone": "09699465546",
    "viber": "09699465546",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 135,
    "code": "PPK",
    "name": "PPK",
    "phone": "09797454724",
    "viber": "09797454724",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 136,
    "code": "ppw",
    "name": "ppw",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 137,
    "code": "PS 2",
    "name": "PS 2",
    "phone": "09979704072",
    "viber": "09979704072",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 138,
    "code": "PTT",
    "name": "PTT",
    "phone": "092025204",
    "viber": "092025204",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 139,
    "code": "PuS",
    "name": "PuS",
    "phone": "0943145331",
    "viber": "0943145331",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 140,
    "code": "R Gyi",
    "name": "R Gyi",
    "phone": "09256179326",
    "viber": "09256179326",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 141,
    "code": "SA",
    "name": "SA",
    "phone": "09440048279",
    "viber": "09440048279",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 142,
    "code": "SGG",
    "name": "SGG",
    "phone": "09663857866",
    "viber": "09663857866",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 143,
    "code": "SH",
    "name": "SH",
    "phone": "09763957336",
    "viber": "09763957336",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 144,
    "code": "shan lay",
    "name": "shan lay",
    "phone": "09678179930",
    "viber": "09678179930",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 145,
    "code": "si thu htun",
    "name": "si thu htun",
    "phone": "09751530113",
    "viber": "09751530113",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 146,
    "code": "SiThu",
    "name": "SiThu",
    "phone": "09440048279",
    "viber": "09440048279",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 147,
    "code": "SL",
    "name": "SL",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 148,
    "code": "sn2",
    "name": "sn2",
    "phone": "09777345607",
    "viber": "09777345607",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 149,
    "code": "SNO",
    "name": "SNO",
    "phone": "09454572199",
    "viber": "09454572199",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 150,
    "code": "SNT",
    "name": "SNT",
    "phone": "0943161508",
    "viber": "0943161508",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 151,
    "code": "SO",
    "name": "SO",
    "phone": "09259028982",
    "viber": "09259028982",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 152,
    "code": "ST",
    "name": "ST",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 153,
    "code": "TM",
    "name": "TM",
    "phone": "09420762258",
    "viber": "09420762258",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 154,
    "code": "TA",
    "name": "TA",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 155,
    "code": "Than Naing",
    "name": "Than Naing",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 156,
    "code": "Than Zaw",
    "name": "Than Zaw",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 157,
    "code": "thein htay 2",
    "name": "thein htay 2",
    "phone": "09756507798",
    "viber": "09756507798",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 158,
    "code": "thiha",
    "name": "thiha",
    "phone": "09987687932",
    "viber": "09987687932",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 159,
    "code": "Thun",
    "name": "Thun",
    "phone": "09985551500",
    "viber": "09985551500",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 160,
    "code": "Thurein",
    "name": "Thurein",
    "phone": "09972690210",
    "viber": "09972690210",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 161,
    "code": "thz",
    "name": "thz",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 162,
    "code": "TLP",
    "name": "TLP",
    "phone": "09450848999",
    "viber": "09450848999",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 163,
    "code": "Tm",
    "name": "Tm",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 164,
    "code": "TMW",
    "name": "TMW",
    "phone": "09976052105",
    "viber": "09976052105",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 165,
    "code": "tns1",
    "name": "tns1",
    "phone": "09976052105",
    "viber": "09976052105",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 166,
    "code": "tns2",
    "name": "tns2",
    "phone": "09880897172",
    "viber": "09880897172",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 167,
    "code": "TNZ",
    "name": "TNZ",
    "phone": "09402721127",
    "viber": "09402721127",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 168,
    "code": "TT",
    "name": "TT",
    "phone": "09959842881",
    "viber": "09959842881",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 169,
    "code": "TTW2",
    "name": "TTW2",
    "phone": "09783366688",
    "viber": "09783366688",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 170,
    "code": "ty 2",
    "name": "ty 2",
    "phone": "09259045677",
    "viber": "09259045677",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 171,
    "code": "TZO",
    "name": "TZO",
    "phone": "09257502037",
    "viber": "09257502037",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 172,
    "code": "U",
    "name": "U",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 173,
    "code": "u ba hla",
    "name": "u ba hla",
    "phone": "09402602389",
    "viber": "09402602389",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 174,
    "code": "U Tun",
    "name": "U Tun",
    "phone": "09694955996",
    "viber": "09694955996",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 175,
    "code": "UTM",
    "name": "UTM",
    "phone": "09682281867",
    "viber": "09682281867",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 176,
    "code": "w2",
    "name": "w2",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 177,
    "code": "wai",
    "name": "wai",
    "phone": "09965010215",
    "viber": "09965010215",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 178,
    "code": "wai lin",
    "name": "wai lin",
    "phone": "09790377005",
    "viber": "09790377005",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 179,
    "code": "Wai Phyo",
    "name": "Wai Phyo",
    "phone": "09952290777",
    "viber": "09952290777",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 180,
    "code": "Wai Yan 1",
    "name": "Wai Yan 1",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 181,
    "code": "win htet kyaw",
    "name": "win htet kyaw",
    "phone": "09400046210",
    "viber": "09400046210",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 182,
    "code": "win tin",
    "name": "win tin",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 183,
    "code": "wlo",
    "name": "wlo",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 184,
    "code": "WMA",
    "name": "WMA",
    "phone": "09259568711",
    "viber": "09259568711",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 185,
    "code": "WMT",
    "name": "WMT",
    "phone": "09791996656",
    "viber": "09791996656",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 186,
    "code": "WT",
    "name": "WT",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 187,
    "code": "ye htun",
    "name": "ye htun",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 188,
    "code": "Ye Thant",
    "name": "Ye Thant",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 189,
    "code": "Ye Ye",
    "name": "Ye Ye",
    "phone": "09985151751",
    "viber": "09985151751",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 190,
    "code": "yg",
    "name": "yg",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 191,
    "code": "YKN",
    "name": "YKN",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 192,
    "code": "ymt",
    "name": "ymt",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 193,
    "code": "YS",
    "name": "YS",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 194,
    "code": "YYH",
    "name": "YYH",
    "phone": "09793456123",
    "viber": "09793456123",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 195,
    "code": "zk",
    "name": "zk",
    "phone": "09452842786",
    "viber": "09452842786",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 196,
    "code": "zaw zaw",
    "name": "zaw zaw",
    "phone": "09980509799",
    "viber": "09980509799",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 197,
    "code": "ZMO",
    "name": "ZMO",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 198,
    "code": "ZSH",
    "name": "ZSH",
    "phone": "0943060371",
    "viber": "0943060371",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 199,
    "code": "zy",
    "name": "zy",
    "phone": "09979568388",
    "viber": "09979568388",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 200,
    "code": "ZZ",
    "name": "ZZ",
    "phone": "09756986962",
    "viber": "09756986962",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 201,
    "code": "ကိုချစ်သန်း",
    "name": "ကိုချစ်သန်း",
    "phone": "09259061477",
    "viber": "09259061477",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 202,
    "code": "ကိုင်",
    "name": "ကိုင်",
    "phone": "09954390009",
    "viber": "09954390009",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 203,
    "code": "ကိုသန့်",
    "name": "ကိုသန့်",
    "phone": "092055699",
    "viber": "092055699",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 204,
    "code": "ကိုဇော်နိုင်",
    "name": "ကိုဇော်နိုင်",
    "phone": "09444035165",
    "viber": "09444035165",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 205,
    "code": "ကိုဇော်ညီ",
    "name": "ကိုဇော်ညီ",
    "phone": "09403746808",
    "viber": "09403746808",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 206,
    "code": "ဆရာမင်းသစ်",
    "name": "ဆရာမင်းသစ်",
    "phone": "09261994629",
    "viber": "09261994629",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 207,
    "code": "ဆရာကျောင်း ၂",
    "name": "ဆရာကျောင်း ၂",
    "phone": "09259058616",
    "viber": "09259058616",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 208,
    "code": "ဆိုတေး",
    "name": "ဆိုတေး",
    "phone": "09259229710",
    "viber": "09259229710",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 209,
    "code": "ထက်အောင်ကို",
    "name": "ထက်အောင်ကို",
    "phone": "09757585852",
    "viber": "09757585852",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 210,
    "code": "ဖက်တီး",
    "name": "ဖက်တီး",
    "phone": "09692072822",
    "viber": "09692072822",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 211,
    "code": "မိငယ်",
    "name": "မိငယ်",
    "phone": "09402930680",
    "viber": "09402930680",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 212,
    "code": "မန်ယူ",
    "name": "မန်ယူ",
    "phone": "09420328282",
    "viber": "09420328282",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 213,
    "code": "မိုးမိုး",
    "name": "မိုးမိုး",
    "phone": "09448262776",
    "viber": "09448262776",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 214,
    "code": "ပုံး",
    "name": "ပုံး",
    "phone": "09961928892",
    "viber": "09961928892",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 215,
    "code": "မျိုးကော်",
    "name": "မျိုးကော်",
    "phone": "09776877939",
    "viber": "09776877939",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 216,
    "code": "သိန်းအောင်",
    "name": "သိန်းအောင်",
    "phone": "09400576500",
    "viber": "09400576500",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 217,
    "code": "ဟန်ထွန်း",
    "name": "ဟန်ထွန်း",
    "phone": "09265311228",
    "viber": "09265311228",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 218,
    "code": "Simpang",
    "name": "Simpang",
    "phone": "",
    "viber": "",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 221,
    "code": "အဖိုးကြီး",
    "name": "အဖိုးကြီး",
    "phone": "09402757340",
    "viber": "09402757340",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 222,
    "code": "အာကာ",
    "name": "အာကာ",
    "phone": "09699894066",
    "viber": "09699894066",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 223,
    "code": "အုန်းချော",
    "name": "အုန်းချော",
    "phone": "09962001873",
    "viber": "09962001873",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 224,
    "code": "နိုင်လင်း",
    "name": "နိုင်လင်း",
    "phone": "09401681953",
    "viber": "09401681953",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 225,
    "code": "ကျော်မင်းသူ",
    "name": "ကျော်မင်းသူ",
    "phone": "09989006837",
    "viber": "09989006837",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 226,
    "code": "ရွှေပိတောက်",
    "name": "ရွှေပိတောက်",
    "phone": "09769900811",
    "viber": "09769900811",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  },
  {
    "id": 227,
    "code": "အောင်လေး.လက",
    "name": "အောင်လေး.လက",
    "phone": "09787428287",
    "viber": "09787428287",
    "is_agent": false,
    "credit_limit": 0,
    "email": "",
    "address": "",
    "body_comm": 0,
    "goal_comm": 0,
    "maung_comm": 0,
    "active": true
  }
],
 matches: [
 { id: 1, round_date: today, match_no: 1, league: "ဘောလုံးပွဲ", match_time: "07:30 PM", home_team_id: 1, away_team_id: 2, fav_side: "home", hdp_goal: 0, hdp_juice: -30, ou_goal: 3, ou_juice: -50, home_score: null, away_score: null, is_ended: false, is_closed: false, is_cancelled: false },
 { id: 2, round_date: today, match_no: 2, league: "ဘောလုံးပွဲ", match_time: "08:30 PM", home_team_id: 4, away_team_id: 5, fav_side: "home", hdp_goal: 2, hdp_juice: 60, ou_goal: 3, ou_juice: 60, home_score: null, away_score: null, is_ended: false, is_closed: false, is_cancelled: false },
 { id: 3, round_date: today, match_no: 3, league: "ဘောလုံးပွဲ", match_time: "09:00 PM", home_team_id: 6, away_team_id: 8, fav_side: "home", hdp_goal: 1, hdp_juice: -20, ou_goal: 2, ou_juice: 80, home_score: null, away_score: null, is_ended: false, is_closed: false, is_cancelled: false },
 { id: 4, round_date: today, match_no: 4, league: "ဘောလုံးပွဲ", match_time: "10:00 PM", home_team_id: 9, away_team_id: 10, fav_side: "away", hdp_goal: 0, hdp_juice: -80, ou_goal: 3, ou_juice: 70, home_score: null, away_score: null, is_ended: false, is_closed: false, is_cancelled: false },
 ],
 slips: [],
 };
}

function loadDb() {
 if (!fs.existsSync(DATA_FILE)) {
 const init = defaultData();
 fs.writeFileSync(DATA_FILE, JSON.stringify(init, null, 2), "utf8");
 return init;
 }
 return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function saveDb(db) {
 fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), "utf8");
}

function formatOdd(goal, juice) {
 const prefix = String(Number(goal) || 0);
 const j = Number(juice) || 0;
 return `${prefix}(${j})`;
}

function calcRatio(diff, line, juice, sideIsFav) {
 if (diff > line) return sideIsFav ? 1 : -1;
 if (diff < line) return sideIsFav ? -1 : 1;
 const j = Number(juice) / 100;
 return sideIsFav ? j : -j;
}

function settleRound(db, roundDate) {
 const round = db.rounds.find((r) => r.round_date === roundDate);
 const up = round ? Number(round.unit_price) : Number(db.settings.unit_price || 100);
 db.slips.filter((s) => s.round_date === roundDate).forEach((slip) => {
 let allEnded = true;
 let bodyUnitsWin = 0;
 let maungMult = 1;
 slip.items.forEach((it) => {
 const m = db.matches.find((x) => x.id === it.match_id);
 if (!m || !m.is_ended || m.home_score === null || m.away_score === null) {
 allEnded = false;
 it.result_status = "Pending";
 it.result_amount = 0;
 return;
 }
 if (m.is_cancelled) {
 it.result_status = "Cancelled";
 it.result_amount = it.units;
 if (slip.bet_mode === "Body") bodyUnitsWin += it.units;
 return;
 }
 const hs = Number(m.home_score), as = Number(m.away_score);
 let ratio = 0;
 if (it.selection === "home" || it.selection === "away") {
 const favScore = m.fav_side === "home" ? hs : as;
 const dogScore = m.fav_side === "home" ? as : hs;
 ratio = calcRatio(favScore - dogScore, m.hdp_goal, m.hdp_juice, it.selection === m.fav_side);
 } else {
 ratio = calcRatio(hs + as, m.ou_goal, m.ou_juice, it.selection === "over");
 }
 it.result_status = ratio > 0 ? (ratio === 1 ? "Win" : `Win ${Math.round(ratio * 100)}%`) : ratio < 0 ? (ratio === -1 ? "Lose" : `Lose ${Math.round(Math.abs(ratio) * 100)}%`) : "Draw";
 if (slip.bet_mode === "Body") {
 const payU = Math.max(0, it.units * (1 + ratio));
 it.result_amount = Math.round(payU * 100) / 100;
 bodyUnitsWin += payU;
 } else {
 maungMult *= Math.max(0, 1 + ratio);
 it.result_amount = Math.round(ratio * 100);
 }
 });
 if (allEnded && slip.items.length) {
 if (slip.bet_mode === "Body") slip.payout_amount = Math.round(bodyUnitsWin * up);
 else slip.payout_amount = Math.round(slip.gross_amount * maungMult);
 }
 });
}

app.post("/api/login", (req, res) => {
 const db = loadDb();
 const ok = String(req.body.username) === String(db.settings.admin_user) && String(req.body.password) === String(db.settings.admin_pass);
 res.json({ ok });
});

app.get("/api/bootstrap", (req, res) => {
 const db = loadDb();
 res.json({
 rounds: db.rounds,
 settings: db.settings,
 teams: db.teams,
 agents: db.agents,
 server_info: { ip: getLanIp(), port: PORT },
 });
});

app.post("/api/rounds", (req, res) => {
 const db = loadDb();
 const rDate = (req.body.round_date || todayMMDDYYYY()).trim();
 const up = Number(req.body.unit_price || 100);
 if (!db.rounds.find((r) => r.round_date === rDate)) db.rounds.unshift({ round_date: rDate, unit_price: up });
 saveDb(db);
 res.json({ ok: true, round_date: rDate });
});

app.post("/api/teams", (req, res) => {
 const db = loadDb();
 const { id, en_name, mm_name, net_name } = req.body;
 if (id) {
 const t = db.teams.find((x) => x.id === Number(id));
 if (t) Object.assign(t, { en_name, mm_name, net_name: net_name || en_name });
 } else {
 const nextId = db.teams.reduce((m, x) => Math.max(m, x.id), 0) + 1;
 db.teams.push({ id: nextId, en_name, mm_name, net_name: net_name || en_name });
 }
 saveDb(db);
 res.json({ ok: true });
});

app.post("/api/teams/delete", (req, res) => {
 const db = loadDb();
 db.teams = db.teams.filter((x) => x.id !== Number(req.body.id));
 saveDb(db);
 res.json({ ok: true });
});

app.post("/api/agents", (req, res) => {
 const db = loadDb();
 const b = req.body;
 const payload = {
 code: (b.code || b.name || "").trim(), name: (b.name || b.code || "").trim(), phone: (b.phone || "").trim(), viber: (b.viber || "").trim(),
 is_agent: !!b.is_agent, credit_limit: Number(b.credit_limit || 0), email: (b.email || "").trim(), address: (b.address || "").trim(),
 body_comm: Number(b.body_comm || 0), goal_comm: Number(b.goal_comm || 0), maung_comm: Number(b.maung_comm || 0), active: b.active !== undefined ? !!b.active : true,
 };
 if (b.id) {
 const ag = db.agents.find((x) => x.id === Number(b.id));
 if (ag) Object.assign(ag, payload);
 } else {
 const nextId = db.agents.reduce((m, x) => Math.max(m, x.id), 0) + 1;
 db.agents.push({ id: nextId, ...payload });
 }
 saveDb(db);
 res.json({ ok: true });
});

app.post("/api/agents/delete", (req, res) => {
 const db = loadDb();
 db.agents = db.agents.filter((x) => x.id !== Number(req.body.id));
 saveDb(db);
 res.json({ ok: true });
});

app.get("/api/matches", (req, res) => {
 const db = loadDb();
 const rDate = req.query.date || "";
 const list = db.matches
 .filter((m) => m.round_date === rDate)
 .sort((a, b) => a.match_no - b.match_no)
 .map((m) => {
 const ht = db.teams.find((t) => t.id === m.home_team_id) || { en_name: "?", mm_name: "?" };
 const at = db.teams.find((t) => t.id === m.away_team_id) || { en_name: "?", mm_name: "?" };
 return {
 ...m, home_en: ht.en_name, home_mm: ht.mm_name, away_en: at.en_name, away_mm: at.mm_name,
 hdp_text: formatOdd(m.hdp_goal, m.hdp_juice), ou_text: formatOdd(m.ou_goal, m.ou_juice),
 };
 });
 res.json(list);
});

app.post("/api/matches", (req, res) => {
 const db = loadDb();
 const b = req.body;
 const payload = {
 round_date: b.round_date, league: b.league || "ဘောလုံးပွဲ", match_time: b.match_time || "08:30 PM",
 home_team_id: Number(b.home_team_id), away_team_id: Number(b.away_team_id), fav_side: b.fav_side || "home",
 hdp_goal: Number(b.hdp_goal || 0), hdp_juice: Number(b.hdp_juice || 0),
 ou_goal: Number(b.ou_goal || 2), ou_juice: Number(b.ou_juice || 0), is_cancelled: !!b.is_cancelled,
 };
 if (b.id) {
 const m = db.matches.find((x) => x.id === Number(b.id));
 if (m) Object.assign(m, payload);
 } else {
 const nextId = db.matches.reduce((m, x) => Math.max(m, x.id), 0) + 1;
 const maxNo = db.matches.filter((x) => x.round_date === b.round_date).reduce((m, x) => Math.max(m, x.match_no), 0);
 db.matches.push({ id: nextId, match_no: maxNo + 1, ...payload, home_score: null, away_score: null, is_ended: false, is_closed: false });
 }
 saveDb(db);
 res.json({ ok: true });
});

app.post("/api/matches/delete", (req, res) => {
 const db = loadDb();
 db.matches = db.matches.filter((x) => x.id !== Number(req.body.id));
 saveDb(db);
 res.json({ ok: true });
});

app.post("/api/scores", (req, res) => {
 const db = loadDb();
 for (const row of req.body.scores || []) {
 const m = db.matches.find((x) => x.id === Number(row.id));
 if (m) {
 m.home_score = row.home_score;
 m.away_score = row.away_score;
 m.is_ended = !!row.is_ended;
 m.is_closed = !!row.is_closed;
 }
 }
 settleRound(db, req.body.round_date);
 saveDb(db);
 res.json({ ok: true });
});

app.get("/api/slips", (req, res) => {
 const db = loadDb();
 const { date = "", agent = "--All--", slip_no = "" } = req.query;
 const rows = db.slips.filter((s) => {
 if (s.round_date !== date) return false;
 if (agent !== "--All--" && s.agent_code !== agent) return false;
 if (slip_no && !s.slip_no.includes(slip_no.trim())) return false;
 return true;
 }).reverse();
 res.json(rows);
});

app.post("/api/slips", (req, res) => {
 const db = loadDb();
 const b = req.body;
 const count = db.slips.filter((s) => s.round_date === b.round_date).length;
 const slipNo = String(1 + count);
 const nextId = db.slips.reduce((m, x) => Math.max(m, x.id), 0) + 1;
 const createdTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
 db.slips.push({
 id: nextId, slip_no: slipNo, round_date: b.round_date, created_time: createdTime,
 agent_code: b.agent_code, bet_mode: b.bet_mode, total_units: Number(b.total_units),
 gross_amount: Number(b.gross_amount), comm_amount: Number(b.comm_amount),
 net_amount: Number(b.net_amount),
 payout_amount: Number(b.payout_amount ?? b.manual_payout ?? 0),
 manual_payout: Number(b.manual_payout ?? b.payout_amount ?? 0),
 item_count: b.items.length,
 items: b.items.map((it) => ({ ...it, result_status: "Pending", result_amount: 0 })),
 });
 settleRound(db, b.round_date);
 saveDb(db);
 res.json({ ok: true, slip_no: slipNo });
});


app.post("/api/slips/delete", (req, res) => {
 const db = loadDb();
 if (!Array.isArray(db.audit_logs)) db.audit_logs = [];
 const slip = db.slips.find((x) => x.id === Number(req.body.id));
 const rDate = slip ? slip.round_date : "";
 if (slip) {
 db.audit_logs.unshift({
 id: Date.now(),
 round_date: slip.round_date,
 time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
 action: "စလစ်ဖျက်",
 agent_code: slip.agent_code,
 slip_no: slip.slip_no,
 detail: (slip.items || []).map((it) => `${it.match_label} (${it.team_side_label || it.selection})`).join(", "),
 total_units: slip.total_units || 0,
 net_amount: slip.net_amount || 0,
 payout_amount: slip.payout_amount || 0,
 });
 }
 db.slips = db.slips.filter((x) => x.id !== Number(req.body.id));
 if (rDate) settleRound(db, rDate);
 saveDb(db);
 res.json({ ok: true });
});

app.post("/api/slips/delete-item", (req, res) => {
 const db = loadDb();
 const slipId = Number(req.body.slip_id);
 const itemIndex = Number(req.body.item_index);
 const slip = db.slips.find((x) => x.id === slipId);
 if (!slip) return res.json({ ok: false });
 if (!Array.isArray(db.audit_logs)) db.audit_logs = [];
 const removedItem = (slip.items || [])[itemIndex];
 if (removedItem) {
 db.audit_logs.unshift({
 id: Date.now(),
 round_date: slip.round_date,
 time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
 action: "ပွဲစဉ်ဖျက်",
 agent_code: slip.agent_code,
 slip_no: slip.slip_no,
 detail: `${removedItem.match_label || ""} [${removedItem.team_side_label || removedItem.selection || ""}] ${removedItem.hdp_display || ""}`,
 total_units: removedItem.units || 0,
 net_amount: slip.net_amount || 0,
 payout_amount: slip.payout_amount || 0,
 });
 }
 slip.items = (slip.items || []).filter((_, idx) => idx !== itemIndex);
 slip.item_count = slip.items.length;
 if (!slip.items.length) {
 db.slips = db.slips.filter((x) => x.id !== slipId);
 } else {
 const round = db.rounds.find((r) => r.round_date === slip.round_date);
 const up = round ? Number(round.unit_price) : Number(db.settings.unit_price || 100);
 let totalUnits = 0, comm = 0;
 slip.items.forEach((it) => {
 const u = Number(it.units || 0);
 const r = Number(it.comm_rate || 0);
 totalUnits += u;
 comm += (u * up * r) / 100;
 });
 const gross = totalUnits * up;
 slip.total_units = totalUnits;
 slip.gross_amount = gross;
 slip.comm_amount = comm;
 slip.net_amount = gross - comm;
 settleRound(db, slip.round_date);
 }
 saveDb(db);
 res.json({ ok: true });
});


app.get("/api/audit", (req, res) => {
 const db = loadDb();
 const date = req.query.date || "";
 const logs = Array.isArray(db.audit_logs) ? db.audit_logs : [];
 const filtered = date ? logs.filter((x) => x.round_date === date) : logs;
 res.json(filtered);
});

app.get("/api/ledger", (req, res) => {
 const db = loadDb();
 const date = req.query.date || "";
 const map = {};
 db.slips.filter((s) => s.round_date === date).forEach((s) => {
 if (!map[s.agent_code]) map[s.agent_code] = { agent_code: s.agent_code, slip_count: 0, sum_units: 0, sum_gross: 0, sum_comm: 0, sum_net: 0, sum_payout: 0 };
 const r = map[s.agent_code];
 r.slip_count += 1; r.sum_units += s.total_units; r.sum_gross += s.gross_amount;
 r.sum_comm += s.comm_amount; r.sum_net += s.net_amount; r.sum_payout += s.payout_amount;
 });
 res.json(Object.values(map));
});

app.post("/api/settings", (req, res) => {
 const db = loadDb();
 Object.assign(db.settings, req.body);
 saveDb(db);
 res.json({ ok: true });
});

app.listen(PORT, "0.0.0.0", () => {
 console.log(`mBet Server running on http://localhost:${PORT} (Mobile: http://${getLanIp()}:${PORT})`);
});