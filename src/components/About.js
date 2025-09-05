import { Button, Card, CardActions, CardContent, Container, Grid, Typography } from '@mui/material'
import React from 'react'

const About = () => {
  return (
    <>
    <Container>
        <Grid container spacing={2}>
          <Grid item xs={3}>
            <Card sx={{ maxWidth: 1490, padding: 2, backgroundColor:'#B3ABAE' }}>
              <CardContent>
                <Typography variant="h4" gutterBottom>About Me!</Typography>
        
                {/* Inner card */}
                <Card sx={{ marginTop: 2 }}>
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div" sx={{ fontFamily: 'serif' }}>
                      Hi! I’m Lindsay.
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      And Pinch of Yum is my little corner of the internet!

I'm the voice, author, and creator behind Pinch of Yum. What started as a casual hobby over 14 years ago in 2010 while I was working as a fourth grade teacher has now grown into a full-blown business (!!) that reaches millions of people with fun recipes each month, with content that has been featured on The Kitchn, CNN, Refinery29, Brit + Co, POPSUGAR, Huffington Post, The Everymom, PureWow, and more.

I live in Saint Paul, MN with my husband Bjork and our dog Sage. My favorite things in life are a big plate of pad Thai, sunny days, and going to the dog park.


                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small">Learn More</Button>
                  </CardActions>
                </Card>
        
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        
    </Container>
    </>
  )
}

export default About
