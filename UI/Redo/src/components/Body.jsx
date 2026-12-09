const Body = ({clubs}) => {
   return (
    <div>
    {clubs.map((club) => {
        return(
            <div className='club_grid'>
                <img className='club_photo' src={club.photo} alt="" />
                <img className='club_logo' src={club.logo} alt="" />
                <p className='club_name'>{club.name}</p>
                <p className='club_catch'>{club.catch}</p>
                <p className='club_about'>{club.about}</p>
                <p className='club_links flex justify-between'>
                  <a href={club.chrome_link} target="_blank">
                      <i class="fa-brands fa-chrome text-4xl"></i>
                  </a>
                  <a href={club.facebook_link} target="_blank">
                      <i class="fa-brands fa-facebook text-4xl"></i>
                  </a>
                  <a href={club.instagram_link} target="_blank">
                      <i class="fa-brands fa-instagram text-4xl"></i>
                  </a>
                  <a href={club.tiktok_link} target="_blank">
                      <i class="fa-brands fa-tiktok text-4xl"></i>
                  </a>
                </p>
                <hr className='col-span-full border-t-4 mt-15'/>
            </div>
        )
    })}
    </div>
  )
}
export default Body
