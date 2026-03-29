const express = require("express");
const nunjucks = require("nunjucks");
const path = require("path");

const app = express();
const port = process.env.PORT || 9898;

nunjucks.configure("views", {
  autoescape: true,
  express: app
});

app.set("view engine", "njk");
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const navLinks = [
  { href: "/", label: "Marketplace" },
  { href: "/logistics", label: "Logistics" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

const products = [
  { id: 1, name: "Industrial Machinery", origin: "China", demand: "High" },
  { id: 2, name: "Textile Raw Materials", origin: "India", demand: "Medium" },
  { id: 3, name: "Consumer Electronics", origin: "China", demand: "Very High" },
  { id: 4, name: "Automotive Parts", origin: "India", demand: "High" },
  { id: 5, name: "Solar Panels", origin: "China", demand: "Very High" },
  { id: 6, name: "Organic Spices", origin: "India", demand: "High" },
  { id: 7, name: "Medical Equipment", origin: "China", demand: "Medium" },
  { id: 8, name: "Fashion Apparel", origin: "India", demand: "High" },
  { id: 9, name: "Smart Home Devices", origin: "China", demand: "High" }
];

const site = {
  companyName: "TradeX Asia",
  navLinks,
  products
};

app.get("/", (req, res) => {
  res.render("index", site);
});

app.get("/logistics", (req, res) => {
  res.render("logistics", site);
});

app.get("/about", (req, res) => {
  res.render("about", site);
});

app.get("/contact", (req, res) => {
  res.render("contact", {
    ...site,
    submitted: req.query.submitted === "1"
  });
});

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

app.post("/quote", (req, res) => {
  res.redirect("/contact?submitted=1");
});

const server = app.listen(port, () => {
  console.log(`TradeX Asia website running at http://localhost:${port}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Error: Port ${port} is already in use. Please kill the existing process or use a different port.`);
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});
