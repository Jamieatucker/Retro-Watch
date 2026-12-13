# Diagram: Retro Watch user flow

```mermaid
flowchart TD
  Start[Open_Retro_Watch] --> Upload[Upload_video]
  Upload --> Device[Select_PSP_or_3DS]
  Device --> Convert[Convert_in_browser]
  Convert --> Ready{Success?}
  Ready -->|Yes| Download[Download_named_file]
  Ready -->|No| Retry[Fix_or_reselect]
  Retry --> Upload
  Download --> EndNode[Copy_to_handheld]
```
