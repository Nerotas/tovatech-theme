# AI Suggestion Page

This guide describes how to use a BigCommerce product export plus Make and OpenAI to build a no-code AI product advisor page. The advisor takes a short form (or chat-style input), scores products based on your custom fields, and returns 1-3 recommendations with short explanations.

## What you need
- BigCommerce product export (CSV or JSON)
- OpenAI Platform account with an API key and billing enabled
- Make account (webhooks + Google Sheets modules)
- A BigCommerce page where you can paste HTML (Page Builder or HTML widget)

## Step 1: Prepare your product data
1) Export products from BigCommerce (CSV).
2) Add custom fields (in BigCommerce) or add columns in the CSV for recommendation data:
   - industries
   - use_cases
   - process_goal
   - constraints
   - price_tier
   - rec_priority (numeric weight, 0-100)
   - product_url
   - image_url
3) Keep values consistent and comma-separated, for example:
   - industries: pharma, aerospace, food
   - use_cases: degassing, emulsification, parts_cleaning

## Step 2: Choose a data store for Make
Option A (recommended): Google Sheets
- Import the CSV into a Sheet called Catalog.
- Each row is a product.

Option B: JSON feed
- Convert the CSV to JSON.
- Host the JSON file (S3, CDN, or BigCommerce file manager).
- Make can pull it with an HTTP request module.

## Step 3: Create your OpenAI API key
1) Create an OpenAI Platform account (platform.openai.com).
2) Add billing.
3) Create an API key.
4) Store the key only inside Make (never in the front-end code).

## Step 4: Build the Make scenario
High-level module flow:
1) Webhook (Custom webhook)
2) Google Sheets (Search rows)
3) Iterator (loop through rows)
4) Set variable (score each product)
5) Array aggregator (collect scores)
6) Sort + top 3
7) OpenAI (generate short reasons)
8) Webhook response (JSON back to the page)

### Webhook input fields
Expect a payload like:
```
{
  "industry": "pharma",
  "use_case": "degassing",
  "process_goal": "clean",
  "constraints": "low_noise, small_footprint",
  "budget": "mid",
  "notes": "glass beakers, sensitive samples"
}
```

### Scoring formula (example)
In Make, calculate a numeric score per product:
```
score = (industry_match * 3)
      + (use_case_match * 3)
      + (goal_match * 2)
      + (constraints_match * 1)
      + rec_priority
```
- Each *_match is 1 or 0 based on whether the product tags contain the input.
- rec_priority is your manual boost value.

### OpenAI prompt idea
Use OpenAI only for explanations, not for selecting products.

System:
```
You are a product advisor. Write a concise reason why each product fits the user. Use 1-2 sentences per product. Do not invent specs.
```
User:
```
User needs: {{notes}}. Inputs: industry={{industry}}, use_case={{use_case}}, goal={{process_goal}}, constraints={{constraints}}.
Products: {{top_3_products_json}}
```

### Webhook response format (example)
```
{
  "results": [
    {
      "name": "Q500 Sonicator",
      "url": "https://example.com/q500",
      "image": "https://example.com/q500.jpg",
      "reason": "High power output and compact footprint make it a strong match for small batch degassing."
    }
  ]
}
```

## Step 5: Add the advisor page in BigCommerce
1) Create a new Page Builder page (or a static page).
2) Paste the HTML from:
   - sandbox-for-page-builder/product-recommendation.html
3) Add this script to the bottom of the HTML and replace the webhook URL:
```
<script>
(function () {
  var form = document.getElementById("aiAdvisorForm");
  var list = document.getElementById("advisorResultsList");
  if (!form || !list) {
    return;
  }

  var webhookUrl = "https://hook.make.com/your-webhook-id";

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var payload = {
      industry: data.get("industry") || "",
      use_case: data.get("use_case") || "",
      process_goal: data.get("process_goal") || "",
      material: data.get("material") || "",
      constraints: data.getAll("constraints").join(", "),
      notes: data.get("notes") || ""
    };

    fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        list.innerHTML = (data.results || []).map(function (item) {
          return (
            '<article class=\"result-card\">' +
              '<div class=\"result-card__visual\" role=\"img\" aria-label=\"Product image\"></div>' +
              '<h3 class=\"result-card__title\">' + item.name + '</h3>' +
              '<p class=\"result-card__reason\">' + item.reason + '</p>' +
              '<a class=\"result-card__cta\" href=\"' + item.url + '\">View product</a>' +
            '</article>'
          );
        }).join(\"\");
      })
      .catch(function () {
        list.innerHTML = '<div class=\"advisor-followup\">Sorry, something went wrong. Please try again.</div>';
      });
  });
})();
</script>
```
4) Publish the page and test.

## Step 6: Add a FAB (optional)
- Use Script Manager to inject a small button on category, product, and industry pages.
- The FAB can open the advisor page in a new tab, or open a small overlay.

## Step 7: Test and measure
- Use Make's webhook testing first.
- Add GA4 events (advisor_start, advisor_submit, advisor_result_click).
- Check results for accuracy and tune rec_priority values.

## Maintenance checklist
- Refresh the product export weekly or monthly.
- Keep tags consistent.
- Adjust rec_priority for strategic products.
- Review OpenAI usage and cost.

## Security notes
- Never expose your OpenAI API key in front-end code.
- Treat the Make webhook URL as a secret (use a hidden token field or query string).
