import { 
  Box, Divider, IconButton, Toolbar, Typography, 
  Drawer, List, ListItem, ListItemButton, 
  ListItemIcon, ListItemText, Button, 
  DialogTitle, Dialog, DialogContent,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Container,
  Checkbox,
  CardHeader
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import RamenDiningIcon from '@mui/icons-material/RamenDining';
import React, { useState } from 'react';
import myImage from '../images/logo.png';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Badge from '@mui/material/Badge';
import myImage1 from '../images/Food1.jpg';
import myImage2 from '../images/Food2.jpg';
import myImage3 from '../images/Food3.png';
import myImage4 from '../images/Food4.png';


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const menuItems = [
    { text: 'Home', icon: <HomeIcon /> },
    { text: 'About', icon: <InfoIcon /> },
    { text: 'Recipes', icon: <RamenDiningIcon /> }
  ];

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
    </Box>
  );

  const topFoods = [
  { label: 'Margherita Pizza' },
  { label: 'Sushi Platter' },
  { label: 'Cheeseburger' },
  { label: 'Pasta Carbonara' },
  { label: 'Tandoori Chicken' },
  { label: 'Ramen Noodles' },
  { label: 'Chocolate Cake' },
  { label: 'Caesar Salad' },
  { label: 'Biryani' },
  { label: 'Falafel Wrap' }
];

const label = { inputProps: { 'aria-label': 'checkbox' } };

  return (
    <>
      <Toolbar sx={{ display: "flex"}}>

  {/* Menu Icon */}
  <IconButton color="inherit" onClick={toggleDrawer(true)}>
    <MenuIcon />
  </IconButton>
  <IconButton color='inherit'>
    <Badge badgeContent={4} color='error'>
        <NotificationsIcon />
    </Badge>
  </IconButton>
  <IconButton color='inherit'>
    <AccountCircleIcon />
  </IconButton>

  {/* Centered Logo */}
  <Box sx={{ flexGrow: 1, display: "flex", marginLeft:45}}>
    <Box
      component="img"
      src={myImage}
      alt="Logo"
      sx={{ height: 50 }}
    />
  </Box>

  {/* Search Section */}
  <Box sx={{ display: "flex", alignItems: "center", gap: 0, mr: 3 }}>
    <IconButton color="inherit" onClick={() => setOpenSearch(true)}>
      <SearchIcon />
    </IconButton>
    <Typography variant="body1">Search Recipes</Typography>
  </Box>

  {/* Sign In Button */}
  <Button variant='contained' color='secondary'>Sign In</Button>

</Toolbar>

      <Divider /> <br />

      <Typography
        sx={{
          fontFamily: 'cursive',
          fontWeight: 'bold',
          textAlign: 'center',
          mt: 3
        }}
      >
        SIMPLE RECIPES MADE FOR REAL, ACTUAL, EVERYDAY LIFE !!
      </Typography>

      {/* Drawer Menu */}
      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>

      {/* Search Dialog */}
      <Dialog open={openSearch} onClose={() => setOpenSearch(false)}>
        <DialogTitle>Search Recipes</DialogTitle>
        <DialogContent>
          <Autocomplete
            options={topFoods}
            getOptionLabel={(option) => option.label}
            renderInput={(params) => (
              <TextField {...params} label="Search your recipe..." variant="outlined" />
            )}
            sx={{ width: 300, mt: 2 }}
          />
        </DialogContent>
      </Dialog> <br /><br />
    <Container>
      <Grid container spacing={2}>
      <Grid item xs={3}>
        <Card sx={{ maxWidth: 275 }}>
          <CardMedia
            component="img"
            alt="green iguana"
            height="140"
            image={myImage1}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div" sx={{fontFamily:'cursive'}}>
              VEG SALAD
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Paper-thin veggies, a shower of herbs, a pile of fried crispy red curry rice, and a limey garlicky vinaigrette all over top. This crispy rice salad is all I want!
            </Typography>
            
          </CardContent>
          <CardActions>
  <Button size="small">Learn More</Button>
</CardActions>


        </Card>
      </Grid>
      <Grid item xs={3}>
        <Card sx={{ maxWidth: 275 }}>
          <CardMedia
            component="img"
            alt="green iguana"
            height="140"
            image={myImage2}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div" sx={{fontFamily:'cursive'}}>
              CHICKEN PITAS
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
Sheet Pan Chicken Pitas with Tzatziki. Part bowl, part salad, part sandwich folded up into any kind of bread you like!
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </Grid>

      <Grid item xs={3}>
        <Card sx={{ maxWidth: 275 }}>
          <CardMedia
            component="img"
            alt="green iguana"
            height="140"
            image={myImage4}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div" sx={{fontFamily:'cursive'}}>
              CHEESE BURGER
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
A burger in a bowl! Ranch-seasoned fries topped with a burger patty and all the fixings, with a drizzle of house sauce to take it over the top!            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </Grid>

      <Grid item xs={3}>
        <Card sx={{ maxWidth: 275 }}>
          <CardMedia
            component="img"
            alt="green iguana"
            height="140"
            image={myImage3}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div" sx={{fontFamily:'cursive'}}>
              SPICY PORK
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              5 Ingredient Spicy Pork! A fancy-feeling dinner recipe that actually comes together in snap. Serve it in bowls, stir-fry it with some veggies!
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </Grid>
      </Grid>
    </Container>     
    
    </>
  );
};

export default Navbar;
