import { useState } from 'react'
import { DataGrid } from '@mui/x-data-grid'
import Paper from '@mui/material/Paper'
import Avatar from '@mui/material/Avatar'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import ButtonGroup from '@mui/material/ButtonGroup'
import Chip from '@mui/material/Chip'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import Divider from '@mui/material/Divider'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { users as initialUsers } from './const/const'
import CustomModal from './component/CustomModal'

const states = ['Alabama', 'Alaska', 'Arizona', 'California', 'Colorado', 'Florida', 'Georgia', 'New York', 'Texas']
const citiesByState = {
  Alabama: ['Birmingham', 'Montgomery', 'Huntsville'],
  Alaska: ['Anchorage', 'Fairbanks', 'Juneau'],
  Arizona: ['Phoenix', 'Tucson', 'Mesa'],
  California: ['Los Angeles', 'San Francisco', 'San Diego'],
  Colorado: ['Denver', 'Boulder', 'Colorado Springs'],
  Florida: ['Miami', 'Orlando', 'Tampa'],
  Georgia: ['Atlanta', 'Savannah', 'Augusta'],
  'New York': ['New York City', 'Buffalo', 'Albany'],
  Texas: ['Houston', 'Austin', 'Dallas'],
}

const emptyForm = { image: '', name: '', surname: '', email: '', state: '', city: '', phone: '' }
const paginationModel = { page: 0, pageSize: 5 }
function RowMenu({ row, onView, onEdit, onDelete }) {
  const [anchor, setAnchor] = useState(null)
  const open = Boolean(anchor)

  return (
    <>
      <IconButton size="small" onClick={(e) => setAnchor(e.currentTarget)}>
        ⋮
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={open}
        onClose={() => setAnchor(null)}
        PaperProps={{ sx: { minWidth: 180, borderRadius: 2, boxShadow: 3 } }}
      >
        <MenuItem
          onClick={() => { setAnchor(null); onView(row) }}
          sx={{ gap: 1.5, py: 1.2 }}
        >
          <span>👤</span> View profile
        </MenuItem>
        <MenuItem
          onClick={() => { setAnchor(null); onEdit(row) }}
          sx={{ gap: 1.5, py: 1.2 }}
        >
          <span>✏️</span> Edit
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => { setAnchor(null); onDelete(row.id) }}
          sx={{ gap: 1.5, py: 1.2, color: 'error.main' }}
        >
          <span>🗑️</span> Delete
        </MenuItem>
      </Menu>
    </>
  )
}

function ProfileDialog({ user, open, onClose, onEdit, onDelete }) {
  if (!user) return null
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <IconButton onClick={onClose} size="small">✕</IconButton>
        <Typography fontWeight={600}>User info</Typography>
        <Box sx={{ width: 32 }} />
      </DialogTitle>
      <Divider />
      <DialogContent>
        <Stack alignItems="center" spacing={1} sx={{ mb: 2, mt: 1 }}>
          <Avatar src={user.avatar} sx={{ width: 90, height: 90, fontSize: 32 }}>
            {user.fullName?.[0]}
          </Avatar>
          <Typography fontWeight={600} fontSize={18}>{user.fullName}</Typography>
          {user.email && <Typography color="text.secondary" fontSize={13}>{user.email}</Typography>}
        </Stack>
        <Divider sx={{ mb: 2 }} />
        <Stack spacing={1.5}>
          {user.city && (
            <Stack direction="row" justifyContent="space-between">
              <Typography color="text.secondary">🔒 City</Typography>
              <Typography>{user.city}</Typography>
            </Stack>
          )}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography color="text.secondary">🕐 Status</Typography>
            <Chip
              label={user.status ? 'ACTIVE' : 'INACTIVE'}
              color={user.status ? 'primary' : 'default'}
              size="small"
              sx={{ fontWeight: 700, fontSize: 11 }}
            />
          </Stack>
          {user.phone && (
            <Stack direction="row" justifyContent="space-between">
              <Typography color="text.secondary">📌 Phone</Typography>
              <Typography>{user.phone}</Typography>
            </Stack>
          )}
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Stack direction="row" spacing={1.5}>
          <Button
            variant="contained"
            startIcon={<span>✏️</span>}
            sx={{ textTransform: 'none', flex: 1 }}
            onClick={() => { onClose(); onEdit(user) }}
          >
            EDIT
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<span>🗑️</span>}
            sx={{ textTransform: 'none', flex: 1 }}
            onClick={() => { onClose(); onDelete(user.id) }}
          >
            DELETE
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  )
}
export default function App() {
  const [users, setUsers] = useState(initialUsers)
  const [loading, setLoading] = useState(false)

  const [openAdd, setOpenAdd] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const [openEdit, setOpenEdit] = useState(false)
  const [editForm, setEditForm] = useState(emptyForm)
  const [editId, setEditId] = useState(null)

  const [profileUser, setProfileUser] = useState(null)
  const [openProfile, setOpenProfile] = useState(false)

  const handleFetch = () => {
    setLoading(true)
    setTimeout(() => { setUsers(initialUsers); setLoading(false) }, 1000)
  }

  const handleChange = (setter) => (field) => (e) => {
    setter((prev) => ({
      ...prev,
      [field]: e.target.value,
      ...(field === 'state' ? { city: '' } : {}),
    }))
  }

  const handleSave = () => {
    if (!form.name) return
    setUsers((prev) => [{
      id: Date.now(),
      fullName: `${form.name} ${form.surname}`.trim(),
      avatar: form.image || '',
      status: true,
      email: form.email,
      city: form.city,
      phone: form.phone,
    }, ...prev])
    setForm(emptyForm)
    setOpenAdd(false)
  }

  const handleEditSave = () => {
    setUsers((prev) => prev.map((u) =>
      u.id === editId
        ? {
            ...u,
            fullName: `${editForm.name} ${editForm.surname}`.trim(),
            avatar: editForm.image || u.avatar,
            email: editForm.email,
            city: editForm.city,
            phone: editForm.phone,
          }
        : u
    ))
    setOpenEdit(false)
  }

  const handleEditOpen = (user) => {
    const [name = '', ...rest] = (user.fullName || '').split(' ')
    setEditForm({
      image: user.avatar || '',
      name,
      surname: rest.join(' '),
      email: user.email || '',
      state: user.state || '',
      city: user.city || '',
      phone: user.phone || '',
    })
    setEditId(user.id)
    setOpenEdit(true)
  }

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }

  const columns = [
    { field: 'id', headerName: 'ID', width: 60 },
    {
      field: 'fullName',
      headerName: 'Full name',
      width: 220,
      renderCell: (params) => (
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Avatar src={params.row.avatar} sx={{ width: 32, height: 32, fontSize: 14 }}>
            {params.row.fullName?.[0]}
          </Avatar>
          {params.row.fullName}
        </Stack>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value ? 'Active' : 'Inactive'}
          color={params.value ? 'success' : 'default'}
          size="small"
        />
      ),
    },
    {
      field: 'actions',
      headerName: '',
      width: 60,
      sortable: false,
      renderCell: (params) => (
        <RowMenu
          row={params.row}
          onView={(row) => { setProfileUser(row); setOpenProfile(true) }}
          onEdit={handleEditOpen}
          onDelete={handleDelete}
        />
      ),
    },
  ]

  const renderFormFields = (formState, onChange) => (
    <>
      <TextField label="Image" placeholder=".png / .jpg / .jpeg" value={formState.image} onChange={onChange('image')} size="small" fullWidth />
      <TextField label="Name" value={formState.name} onChange={onChange('name')} size="small" fullWidth />
      <TextField label="Surname" value={formState.surname} onChange={onChange('surname')} size="small" fullWidth />
      <TextField label="E-mail" type="email" value={formState.email} onChange={onChange('email')} size="small" fullWidth />
      <FormControl fullWidth size="small">
        <InputLabel>State</InputLabel>
        <Select value={formState.state} label="State" onChange={onChange('state')}>
          <MenuItem value=""><em>Choose state</em></MenuItem>
          {states.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </Select>
      </FormControl>
      <FormControl fullWidth size="small">
        <InputLabel>City</InputLabel>
        <Select value={formState.city} label="City" onChange={onChange('city')} disabled={!formState.state}>
          <MenuItem value=""><em>All cities</em></MenuItem>
          {(citiesByState[formState.state] || []).map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </Select>
      </FormControl>
      <TextField label="Phone" type="tel" value={formState.phone} onChange={onChange('phone')} size="small" fullWidth />
    </>
  )

  return (
    <Stack spacing={2} sx={{ p: 3 }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <Button
          variant="contained"
          startIcon={<span>+</span>}
          sx={{ borderRadius: 2, textTransform: 'none', px: 2.5 }}
          onClick={() => setOpenAdd(true)}
        >
          NEW
        </Button>
        <ButtonGroup variant="outlined">
          <Button onClick={() => alert('Submit!')}>Submit</Button>
          <Button onClick={handleFetch}>Fetch data</Button>
          <Button loading={loading} loadingPosition="start" startIcon={<span>💾</span>}>Save</Button>
        </ButtonGroup>
      </Stack>

      <CustomModal title="Add new" open={openAdd} handleClose={() => { setForm(emptyForm); setOpenAdd(false) }} onSuccess={handleSave}>
        {renderFormFields(form, handleChange(setForm))}
      </CustomModal>

      <CustomModal title="Edit user" open={openEdit} handleClose={() => setOpenEdit(false)} onSuccess={handleEditSave}>
        {renderFormFields(editForm, handleChange(setEditForm))}
      </CustomModal>

      <ProfileDialog
        user={profileUser}
        open={openProfile}
        onClose={() => setOpenProfile(false)}
        onEdit={handleEditOpen}
        onDelete={handleDelete}
      />

      <Paper sx={{ height: 400, width: '100%' }}>
        <DataGrid
          rows={users}
          columns={columns}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[5, 10]}
          checkboxSelection
          sx={{ border: 0 }}
        />
      </Paper>
    </Stack>
  )
}
