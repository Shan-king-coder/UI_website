import React from 'react'
import jci_logo from '../assets/jci/jci.png'
import jci_photo from '../assets/jci/jci_photo.png'
import sigma_logo from '../assets/sigma/sigma_logo.png'
import sigma_photo from '../assets/sigma/sigma_photo.png'
import tlds_logo from '../assets/tlds/tlds_logo.png'
import tlds_photo from '../assets/tlds/tlds_photo.jpg'
import Body from "./Body"

const ClubList = () => {
 const clubs = [
    {
      logo: jci_logo,
      photo: jci_photo,
      name: "Junior's Chamber International University of Ibadan (JCIN UI)",
      catch: "Ever thought about becoming a better leader, developing entrepreneurial skills, building meaningful relationships and contributing to society while still in university? Then Junior Chamber International Nigeria, University of Ibadan (JCIN UI), is worth exploring.",
      about:`
            JCIN UI is a community of young people committed to developing leadership skills, 
            driving innovation and creating positive social change. Its impact is reflected 
            in initiatives such as Voices of Tomorrow (2026), which reached five secondary schools 
            in Ibadan with leadership, public-speaking and critical-thinking training. 
            Through Waste to Wealth (2022), the organisation promoted recycling and upcycling, 
            with a cleanup exercise at Ojoo Market reportedly collecting about 700kg of waste. 
            Other activities include blood donation exercises, inter-secondary school debate 
            competitions and its Officers Training School (2025), which equipped members with 
            skills in leadership, communication, teamwork and project management. Beyond these 
            initiatives, JCIN UI provides opportunities to build practical skills, take on 
            responsibilities, network and turn ideas into meaningful action. It offers a chance 
            to develop your potential and make a difference even before graduation. 
            If you like what you're seeing make sure you check out their social media handles
      `,
      chrome_link: 'https://jcinunibadan.org/',
      facebook_link: 'https://www.facebook.com/jcinunibadan/',
      instagram_link: 'https://www.instagram.com/jcinunibadan/?hl=en',
      tiktok_link: 'https://www.tiktok.com/@jcinigeria',
    },
    {
      logo: sigma_logo,
      photo: sigma_photo,
      name: "Sigma Club, University of Ibadan",
      catch: "Ever thought of sharpening your intellect, developing leadership qualities, building lasting brotherhood, contributing to society, and embracing a longstanding tradition of excellence? Then Sigma Club is worth exploring.",
      about:`
            Founded in 1950, Sigma Club is the oldest student organisation in sub-Saharan Africa, 
            with a longstanding tradition of scholarship, philanthropy, leadership and brotherhood. 
            Its impact is reflected in initiatives such as the Roseline Etuokwu National Secondary 
            School Quiz Competition, which has expanded to over 1,000 schools across the South-West, 
            and the Sigma Scholarship Scheme, which supports students facing financial difficulties. 
            Through its Sigma Health Outreach, the club has also provided medical check-ups, screenings 
            and health education to underserved communities. Other notable activities include the Sigma 
            National Public Lecture Series, which has featured distinguished personalities such as former 
            Vice-President Yemi Osinbajo and MTN Nigeria CEO Karl Toriola, the Sigma Essay Competition, 
            and charitable donations to Jaja Clinic, Agodi Correctional Centre and other communities. 
            Beyond these initiatives, Sigma Club provides a platform for intellectual development, 
            meaningful relationships, leadership and service. Its enduring brotherhood connects 
            generations of members, offering opportunities to grow, uphold a legacy of excellence 
            and contribute meaningfully to society.
            If you like what you're seeing make sure you check out their social media handles
      `,
      chrome_link: 'https://www.sigmaclubui.com/',
      facebook_link: 'https://www.facebook.com/Sigma-Club-149263035139248/',
      instagram_link: 'https://www.instagram.com/sigmaclub_official/',
      tiktok_link: 'https://www.tiktok.com/@sigmaclubofficial',
    },
    {
      logo: tlds_logo,
      photo: tlds_photo,
      name: "The Literary and Debating Society University of Ibadan",
      catch: "Ever thought of developing critical thinking, sharpening public-speaking skills, and engaging in intellectual discourse? Then The Literary and Debating Society (TLDS UI), is worth exploring.",
      about:`
           The Literary and Debating Society, University of Ibadan (TLDS UI), is the umbrella body 
           for literary and debating activities across the university. Its activities are headlined 
           by Jaw War, the largest inter-hall and inter-faculty public-speaking competition in 
           Sub-Saharan Africa, featuring weeks of debates between halls, faculties and competing 
           universities. Other notable activities include the Inter-University National Oratory Competition, 
           Rookie debates, Freshers’ Oratory Competitions, inter-faculty quizzes, public-speaking bootcamps,
           literary competitions, reading clubs and its newsletter. Through these events, the society 
           provides students with platforms to compete, showcase their eloquence, engage with diverse 
           topics and develop their debating and oratory skills. Beyond the competitions, TLDS UI brings 
           together students from across the university through its literary, debating and intellectual 
           activities. If you like what you're seeing, make sure you check out their social media handles.
      `,
      chrome_link: 'https://uilndsociety.substack.com/',
      facebook_link: 'https://www.facebook.com/jcinunibadan/',
      instagram_link: 'https://www.instagram.com/tlds_ibadanui/',
      tiktok_link: 'https://www.youtube.com/@jawwarofficial6655',
    }
  ]
 
  return(
    <Body clubs = {clubs}/>
  )
 
}

export default ClubList
