import { Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';

const UserItem = ({ item, onDelete }) => {
    return (
        <Card sx={{ minWidth: 345 }}>
            <CardMedia
                sx={{ height: 140 }}
                image={item.avatar}
                title={item.fullName}
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {item.fullName}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {item.status ? "Active" : "Inactive"}
                </Typography>
            </CardContent>
            <CardActions>
                <Button variant='contained' color='error' onClick={() => onDelete(item.id)}>Delete</Button>
                <Button>Learn More</Button>
            </CardActions>
        </Card>
    );
}

export default UserItem;
