import React from "react";
import {
  Box,
  Button,
  Paper,
  TextField,
  IconButton,
  Tooltip,
  CircularProgress,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import DownloadIcon from "@mui/icons-material/Download";
import SyncIcon from "@mui/icons-material/Sync";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import StopIcon from "@mui/icons-material/Stop";
import MicIcon from "@mui/icons-material/Mic"; // <--- Imported

export default function EditorArea({
  content,
  setContent,
  onSync,
  onSave,
  onExport,

  // Magic AI Edit
  onVoiceEdit,
  isEditingRecording,
  isEditingProcessing,

  // Simple Transcription (NEW)
  onEditorTranscribe,
  isEditorTranscribing,
  isEditorTranscribingProcessing,
}) {
  return (
    <Box
      sx={{
        height: "100%",
        overflowY: "auto",
        bgcolor: "#121212",
        px: 2,
        pb: 5,
      }}
    >
      {/* Toolbar */}
      <Box
        sx={{
          my: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        {/* 1. Magic Mic (AI Edit) */}
        <Tooltip title={isEditingRecording ? "توقف" : "ویرایش هوشمند با صدا"}>
          <IconButton
            onClick={onVoiceEdit}
            disabled={isEditorTranscribing} // Disable if other mic is active
            sx={{
              bgcolor: isEditingRecording ? "#d32f2f" : "#2c2c2c",
              color: isEditingRecording ? "white" : "#FFC400",
              width: 56,
              height: 56,
              borderRadius: "50%",
              border: "1px solid #444",
              "&:hover": { bgcolor: isEditingRecording ? "#b71c1c" : "#444" },
              boxShadow: isEditingRecording
                ? "0 0 15px rgba(244, 67, 54, 0.6)"
                : "none",
              transition: "all 0.3s ease",
              opacity: isEditorTranscribing ? 0.3 : 1,
            }}
          >
            {isEditingProcessing ? (
              <CircularProgress size={24} color="inherit" />
            ) : isEditingRecording ? (
              <StopIcon sx={{ fontSize: 30 }} />
            ) : (
              <AutoFixHighIcon sx={{ fontSize: 28 }} />
            )}
          </IconButton>
        </Tooltip>

        {/* 2. Transcription Mic (NEW) - Appends Text */}
        <Tooltip
          title={isEditorTranscribing ? "توقف" : "تایپ صوتی (اضافه به متن)"}
        >
          <IconButton
            onClick={onEditorTranscribe}
            disabled={isEditingRecording} // Disable if other mic is active
            sx={{
              bgcolor: isEditorTranscribing ? "#d32f2f" : "#2c2c2c",
              color: isEditorTranscribing ? "white" : "#29b6f6", // Light Blue for distinction
              width: 56,
              height: 56,
              borderRadius: "50%",
              border: "1px solid #444",
              "&:hover": { bgcolor: isEditorTranscribing ? "#b71c1c" : "#444" },
              boxShadow: isEditorTranscribing
                ? "0 0 15px rgba(244, 67, 54, 0.6)"
                : "none",
              transition: "all 0.3s ease",
              opacity: isEditingRecording ? 0.3 : 1,
            }}
          >
            {isEditorTranscribingProcessing ? (
              <CircularProgress size={24} color="inherit" />
            ) : isEditorTranscribing ? (
              <StopIcon sx={{ fontSize: 30 }} />
            ) : (
              <MicIcon sx={{ fontSize: 28 }} />
            )}
          </IconButton>
        </Tooltip>

        {/* 3. Update Button */}
        <Button
          variant="outlined"
          onClick={onSync}
          startIcon={<SyncIcon />}
          sx={{
            borderRadius: 50,
            px: 3,
            py: 1.2,
            fontSize: "1rem",
            color: "#90caf9",
            borderColor: "#90caf9",
            minWidth: "130px",
            flexGrow: { xs: 1, sm: 0 },
          }}
        >
          بروزرسانی
        </Button>

        {/* 4. Save Button */}
        <Button
          variant="contained"
          onClick={onSave}
          startIcon={<SaveIcon />}
          color="success"
          sx={{
            borderRadius: 50,
            px: 3,
            py: 1.2,
            fontSize: "1rem",
            fontWeight: "bold",
            minWidth: "110px",
            flexGrow: { xs: 1, sm: 0 },
          }}
        >
          ذخیره
        </Button>

        {/* 5. Export Button */}
        <Button
          variant="contained"
          onClick={onExport}
          startIcon={<DownloadIcon />}
          color="primary"
          sx={{
            borderRadius: 50,
            px: 3,
            py: 1.2,
            fontSize: "1rem",
            fontWeight: "bold",
            minWidth: "110px",
            flexGrow: { xs: 1, sm: 0 },
          }}
        >
          دانلود
        </Button>
      </Box>

      {/* EDITOR PAPER */}
      <Paper
        elevation={3}
        sx={{
          minHeight: "100vh",
          borderRadius: "28px",
          bgcolor: "#1e1e1e",
          border: "1px solid #333",
          display: "flex",
          flexDirection: "column",
          opacity:
            isEditingProcessing || isEditorTranscribingProcessing ? 0.6 : 1,
          pointerEvents:
            isEditingProcessing || isEditorTranscribingProcessing
              ? "none"
              : "auto",
          transition: "opacity 0.3s",
          mb: 4,
        }}
      >
        <TextField
          multiline
          fullWidth
          variant="standard"
          placeholder={
            isEditingProcessing
              ? "هوش مصنوعی در حال ویرایش متن شماست..."
              : isEditorTranscribingProcessing
              ? "در حال تبدیل گفتار به متن..."
              : "متن نهایی..."
          }
          value={content}
          onChange={(e) => setContent(e.target.value)}
          InputProps={{ disableUnderline: true }}
          sx={{
            flex: 1,
            p: 4,
            "& .MuiInputBase-root": {
              alignItems: "flex-start",
              color: "#e0e0e0",
              fontSize: "1.25rem",
              lineHeight: 2,
            },
            "& .MuiInputBase-input": {
              minHeight: "85vh !important",
            },
          }}
        />
      </Paper>
    </Box>
  );
}
