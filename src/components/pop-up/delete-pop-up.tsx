import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

interface DeletePopupProps {
  open: boolean;
  sectionName: string;
  itemName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const DeletePopup = ({
  open,
  sectionName,
  itemName,
  onConfirm,
  onCancel,
}: DeletePopupProps) => (
  <Dialog
    open={open}
    onClose={onCancel}
  >
    <DialogTitle>¿Estás seguro?</DialogTitle>
    <DialogContent>
      <Typography>
        ¿Desea eliminar el <strong>{sectionName}</strong>: <strong>{itemName}</strong>?
      </Typography>
    </DialogContent>
    <DialogActions>
      <Button
        onClick={onCancel}
        color="inherit"
      >
        Cancelar
      </Button>
      <Button
        onClick={onConfirm}
        color="error"
        variant="contained"
      >
        Aceptar
      </Button>
    </DialogActions>
  </Dialog>
);
