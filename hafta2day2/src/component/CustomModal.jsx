import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";

const CustomModal = ({ open, handleClose, onSuccess, children, title }) => {
  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      role="alertdialog">
      <DialogTitle id="alert-dialog-title">{title}</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: "10px", width: 400 }}>
        {children}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={onSuccess} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CustomModal;
