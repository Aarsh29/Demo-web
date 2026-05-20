import urllib.request
import re
import json

urls = {
  "passenger": "https://www.powerzoneworld.com/passenger-vehicles",
  "two-wheeler": "https://www.powerzoneworld.com/two-wheeler-vehicles",
  "commercial": "https://www.powerzoneworld.com/commercial-vehicles",
  "inverters": "https://www.powerzoneworld.com/hups"
}

results = {}

for cat, url in urls.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
            
            # Simple regex to find product cards or images and titles.
            # Often they have something like:
            # <h3>Product Name</h3>
            # <img src="product.png">
            # We'll just extract all img tags that have 'battery' or 'product' or similar in src.
            # Let's see the first few lines of html.
            # We'll just grab all product names and images if we can, 
            # or just dump the raw matches out to a file so we can analyze the structure.
            
            # Find all images
            imgs = set(re.findall(r'<img[^>]+src="([^">]+)"', html))
            # Keep only ones that look like product images
            product_imgs = [img for img in imgs if 'upload' in img.lower() or 'product' in img.lower() or '.png' in img.lower() or 'pzb' in img.lower()]
            
            results[cat] = product_imgs
    except Exception as e:
        results[cat] = str(e)

with open("scrape_test.json", "w") as f:
    json.dump(results, f, indent=2)

print("Scraped successfully to scrape_test.json")
