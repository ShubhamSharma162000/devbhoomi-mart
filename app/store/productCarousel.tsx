// "use client";

// import Slider from "react-slick";
// import ProductCard from "./productCard";

// export default function ProductCarousel({ products }: any) {
//   var settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     responsive: [
//       {
//         breakpoint: 1024, // laptop
//         settings: { slidesToShow: 3 },
//       },
//       {
//         breakpoint: 768, // tablet
//         settings: { slidesToShow: 2 },
//       },
//       {
//         breakpoint: 480, // mobile
//         settings: { slidesToShow: 1 },
//       },
//     ],
//   };

//   return (
//     <Slider {...settings}>
//       {products.map((p: any, i: number) => (
//         <ProductCard key={i} {...p} />
//       ))}
//     </Slider>
//   );
// }
