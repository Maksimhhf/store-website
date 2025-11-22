import React from "react";

const Page_4 = () => {
  const gradePost = [
    {
      id: "g1",
      title:
        "The cushioning is perfect — soft enough to protect my knees, but still responsive.",
      star: "/Star_5.svg",
      rating: 4.0,
      image: "/photo_1.jpg",
      name: "Emily",
      social: "User since 2021",
    },
    {
      id: "g2",
      title:
        "They fit perfectly right out of the box. No blisters, no discomfort — just pure comfort from the first run.",
      star: "/Star_5.svg",
      rating: 5.0,
      image: "/photo_2.jpg",
      name: "Miles",
      social: "User since 2024",
    },
    {
      id: "g3",
      title:
        "Great balance between comfort and performance. They give me confidence on every run.",
      star: "/Star_5.svg",
      rating: 5.0,
      image: "/photo_3.jpg",
      name: "Sophia",
      social: "User since 2023",
    },
    {
      id: "g4",
      title:
        "Stylish and comfortable at the same time! I wear them not only for running but also for everyday walks.",
      star: "/Star_5.svg",
      rating: 5.0,
      image: "/photo_4.jpg",
      name: "Olivia",
      social: "User since 2022",
    },
    {
      id: "g5",
      title:
        "I love how supportive they are. My feet don’t get tired even after hours of jogging.",
      star: "/Star_4.svg",
      rating: 4.0,
      image: "/photo_5.jpg",
      name: "Sophia",
      social: "User since 2019",
    },
    {
      id: "g6",
      title:
        "These shoes feel incredibly light, almost like I’m not wearing anything. Perfect for my daily runs.",
      star: "/Star_5.svg",
      rating: 5.0,
      image: "/photo_6.jpg",
      name: "Ethan",
      social: "User since 2020",
    },
    {
      id: "g7",
      title:
        "I’ve tried different brands, but the cushioning in the Nike Journey Run is unmatched.",
      star: "/Star_5.svg",
      rating: 5.0,
      image: "/photo_7.jpg",
      name: "Daniel",
      social: "User since 2020",
    },
    {
      id: "g8",
      title:
        "The breathable material makes such a difference. No more sweaty feet during training!",
      star: "/Star_5.svg",
      rating: 5.0,
      image: "/photo_8.jpg",
      name: "Charlotte",
      social: "User since 2021",
    },
    {
      id: "g9",
      title:
        "These sneakers motivate me to run more. They feel energetic and give me a good push forward.",
      star: "/Star_4.svg",
      rating: 4.0,
      image: "/photo_9.jpg",
      name: "Grace",
      social: "User since 2022",
    },
  ];

  return (
    <div>
      <div className="page_4">
        <div className="first_text_page4">
          <div className="text-big-page4">
            <h1>Nike Journey Run through the eyes of runners</h1>
          </div>
          <div className="text-small-page4">
            <p>Nike Journey Run through the eyes of runners</p>
          </div>
        </div>
        <div className="second_text_page4 ">
          <div className="slider_track">
            {gradePost.map((g) => (
              <div className="card_grade">
                <div>
                  <div className="title_page_4">{g.title}</div>
                </div>
                <div className="grade_page_4">
                  <div className="star_page_4">
                    <img src={g.star} alt="" />
                  </div>
                  <div className="rating_page_4">{g.rating.toFixed(1)}</div>
                </div>
                <div className="info_page_4">
                  <div className="image_page_4">
                    <img src={g.image} alt="" />
                  </div>
                  <div>
                    <div className="name_page_4">{g.name}</div>
                    <div className="social_page_4">{g.social}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page_4;
