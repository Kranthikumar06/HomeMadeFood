# Homemade Food Items Website

A simple website for homemade food items: pickles, chekodi, laddus and pulihora.
Customers choose items, enter their delivery address and location, and send the order on WhatsApp.

## Run on GitHub Pages

1. Create a new repository on GitHub, for example `homemade-food-website`.
2. Upload `index.html`, `README.md`, and the `css`, `js`, and `assets` folders to the repository. Keep the folder structure unchanged.
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait a minute, then open the GitHub Pages link shown there. That is your live website link to share with customers.

## Notes

- Prices on the website are default prices. Update them in `js/script.js`, or ask Dost to update the website and export it again.
- Orders are sent to the WhatsApp number set in the website.
- Customer location works only when the customer allows location in their browser. GitHub Pages uses HTTPS, so location permission can work there.
