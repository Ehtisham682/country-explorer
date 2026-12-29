module.exports = async (req, res) => {
  const { name, code, region } = req.query;
  let url = "https://api.restcountries.com/countries/v5";

  if (name) url += `/names.common?q=${encodeURIComponent(name)}`;
  else if (code) url += `/codes.alpha_3/${encodeURIComponent(code)}?response_fields=names.common,codes.alpha_3`;
  else if (region) url += `?region=${encodeURIComponent(region)}`;
  else url += "?limit=100&offset=1";

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${process.env.COUNTRIES_API_KEY}` },
  });
  res.status(response.status).json(await response.json());
};
