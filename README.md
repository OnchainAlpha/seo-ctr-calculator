# SEO CTR calculator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/seo-ctr-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Estimate the change in organic search clicks if click-through rate (CTR) changes while impressions stay constant. Compare a baseline with your own target.

![SEO CTR calculator with sample data](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20seo-ctr-calculator) and mention `seo-ctr-calculator`.

## Try the example

The sample starts at 20,000 impressions and 4% CTR. Change the target to 6% to move from 800 to 1,200 clicks. The absolute improvement is two percentage points and the relative increase is 50%. Choose **Try a lower CTR** to see a decline.

Use whole impressions from 0 to 1 billion and rates from 0 to 100 with up to two decimal places. The calculator rounds each scenario to the nearest whole click before subtracting. The relative rate change is undefined when the initial CTR is zero. The longer bar represents the larger estimated click count.

The target rate is an assumption. This calculation cannot predict future traffic or how a search engine will rank a page.

This independent JavaScript demo uses fictional starter data. It runs locally in your browser without signing in or sending your entries to a service. Reload the page or choose **Reset** to restore the example.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/seo-ctr-calculator/archive/refs/heads/main.zip), extract the files and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the calculation on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate(20000, 4, 6).delta); // 400
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
