import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';


interface RedesSociaisProps {
  mobile?: boolean;
}

export function RedesSociais({ mobile }: RedesSociaisProps) {

  return (
    <>
      {
        mobile ? ( //se for mobile, os ícones serão transferidos
          <>
            <a href="https://github.com/Maxwell-Santos"
              target="_blank"
              rel="noreferrer"
            >
              <span
              className="flex items-center p-2 bg-cards rounded-md"
              >
                <GitHubIcon
                  fontSize="large"
                  className="text-articles hover:text-secondary transition-all"
                />
              </span>

            </a>

            <a href="https://www.linkedin.com/in/maxwell-santos-2ab722210"
              rel="noreferrer"
              target="_blank"
            >
              <span
                className="flex items-center p-2 bg-cards rounded-md text-sky-500"
              >
                <LinkedInIcon
                  fontSize="large"
                />
              </span>
            </a>
          </>

        ) : (

          <div className='flex-col gap-3 hidden md:flex'>
            <a href="https://www.linkedin.com/in/maxwell-santos-2ab722210"
              rel="noreferrer"
              target="_blank"
            >
              <span
                className="flex items-center p-2 text-sky-500 gap-1 hover:bg-nav/10 rounded-full transition-all hover:-translate-y-1"
              >
                <LinkedInIcon
                  fontSize="large"
                />
              </span>
            </a>
          </div>
        )
      }
    </>
  )
}
