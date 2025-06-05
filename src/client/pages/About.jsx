import React from 'react'
import '../../../public/StylesMain'



export default function About(){
  return(
    <box-l padding="var(--s1)" borderWidth="0">
    <div id="about">
       <box-l borderWidth="0" padding="var(--s1)">
          <h2><span>#</span>about</h2>
       </box-l>
       <sidebar-l side="right" sideWidth="20rem" > 
       <box-l padding="0" borderWidth="0" >
        <p>Detail-oriented Business Analyst with a strong foundation in web technologies and a passion for solving complex problems through data-driven insights and cross-functional collaboration. My background in front-end and back-end development has equipped me with a deep understanding of system architecture, user experience, and technical implementation—skills I now apply to analyzing workflows, identifying improvement opportunities, and supporting product and operational decision-making.</p>
        <p>I bring experience translating business needs into actionable solutions, communicating effectively with stakeholders, and contributing to projects that enhance efficiency, compliance, and customer experience. Adept in tools like SQL, Excel, and dashboarding platforms, I thrive in environments where I can blend technical aptitude with strategic thinking.
        </p>
        <p>Outside of work, I enjoy camping, collecting vinyl records, and exploring new places—experiences that keep me curious, grounded, and open to new perspectives.</p>
        </box-l>       
        <box-l padding="0" borderWidth="0">
          <reel-l itemWidth="300px">
          <picture>
              <source srcset="/reel_imagehd_3.jpg" media="(min-width:85rem)"/>
              <source srcset="/reel_image3_1x.jpg" media="(min-width:75rem)"/>
              <source srcset="/reel_image3_2x.jpg" media="(min-width:40rem)"/>
              <img src="/reel_image3_3x.jpg" alt="Profile Picture" loading="lazy" decoding="async"/>
            </picture>
            <picture>
              <source srcset="/reel_imagehd_2.jpg" media="(min-width:85rem)"/>
              <source srcset="/reel_image2_1x.jpg" media="(min-width:75rem)"/>
              <source srcset="/reel_image2_2x.jpg" media="(min-width:40rem)"/>
              <img src="/reel_image2_3x.jpg" alt="my listening station." loading="lazy" decoding="async"/>
            </picture>
            <frame-l ratio="1:1">
            <picture>
              <source srcset="/reel_imagehd_6.jpg" media="(min-width:85rem)"/>
              <source srcset="/reel_image6_1x.jpg" media="(min-width:75rem)"/>
              <source srcset="/reel_image6_2x.jpg" media="(min-width:40rem)"/>
              <img src="/reel_image6_3x.jpg" alt="drawing of cactuc man" loading="lazy" decoding="async"/>
            </picture>
            </frame-l>
              <picture>
              <source srcset="/reel_imagehd_7.jpg" media="(min-width:85rem)"/>
              <source srcset="/reel_image7_1x.jpg" media="(min-width:75rem)"/>
              <source srcset="/reel_image7_2x.jpg" media="(min-width:40rem)"/>
              <img src="/reel_image7_3x.jpg" alt="me at bryce canyon" loading="lazy" decoding="async"/>
            </picture>
            <picture>
              <source srcset="/reel_imagehd_5.jpg" media="(min-width:85rem)"/>
              <source srcset="/reel_image5_1x.jpg" media="(min-width:75rem)"/>
              <source srcset="/reel_image5_2x.jpg" media="(min-width:40rem)"/>
              <img src="/reel_image5_3x.jpg" alt="a descr" loading="lazy" decoding="async"/>
            </picture>
            <picture>
              <source srcset="/reel_imagehd_4.jpg" media="(min-width:85rem)"/>
              <source srcset="/reel_image4_1x.jpg" media="(min-width:75rem)"/>
              <source srcset="/reel_image4_2x.jpg" media="(min-width:40rem)"/>
              <img src="/reel_image4_3x.jpg" alt="a descr" loading="lazy" decoding="async"/>
            </picture>
            <picture>
              <source srcset="/reel_imagehd_1.jpg" media="(min-width:85rem)"/>
              <source srcset="/reel_image1_1x.jpg" media="(min-width:75rem)"/>
              <source srcset="/reel_image1_2x.jpg" media="(min-width:40rem)"/>
              <img src="/reel_image1_3x.jpg" alt="Photography Interest image of Wendover Will" loading="lazy" decoding="async"/>
            </picture>
          </reel-l>
        </box-l>   
       </sidebar-l>
       </div>
     </box-l>
  )
}