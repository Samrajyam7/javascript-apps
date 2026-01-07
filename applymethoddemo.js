//Apply method
const ProductInfo = {
  ProductDetails: function (rating, price) {
    return this.pid + " " + this.pname + " " + rating + " " + price;
  },
};
const product = {
  pid: 1001,
  pname: "Sony",
};
console.log(ProductInfo.ProductDetails.apply(product, [4.5, 50000])); // 1001 Sony Tv 4.5 50000
