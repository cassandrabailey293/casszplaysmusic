import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FavoriteIcon from '@mui/icons-material/Favorite';

const KOFI_URL = 'https://ko-fi.com/casszimmerman';
const KOFI_COLOR = '#FF5E5B';

export default function Support() {
  return (
    <>
      <h2 className="section-title">Support My Music</h2>
      <hr className="section-divider" />
      <p style={{ margin: '0 0 2rem 0', fontSize: '1rem', color: '#888', maxWidth: '560px' }}>
        If you enjoy my music and want to help me keep creating, consider buying me a coffee on Ko-fi.
        <br></br>
        Every little bit means the world.
      </p>
      <Box>
        <Button
          href={KOFI_URL}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<FavoriteIcon />}
          variant="outlined"
          sx={{
            color: KOFI_COLOR,
            borderColor: KOFI_COLOR,
            fontFamily: 'Georgia, serif',
            letterSpacing: '0.06em',
            textTransform: 'none',
            fontSize: '1rem',
            px: 3,
            py: 1.2,
            '&:hover': {
              backgroundColor: `${KOFI_COLOR}18`,
              borderColor: KOFI_COLOR,
            },
          }}
        >
          Support on Ko-fi
        </Button>
      </Box>
    </>
  );
}
