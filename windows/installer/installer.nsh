; What Estran adds to electron-builder's installer: its place in Windows' Default apps, and the
; question about your data when it is removed. SHELL_CONTEXT is HKCU for an install for you alone,
; HKLM for one for everyone.

!define CRA_CLASS "EstranHTML"
!define CRA_CLIENT "Software\Clients\StartMenuInternet\Estran"

!macro craTellShell
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)' ; SHCNE_ASSOCCHANGED
!macroend

; "--" before the address: what follows is never read as a switch, whatever a link holds.
!macro craOpenCommand KEY
  WriteRegStr SHELL_CONTEXT "${KEY}\DefaultIcon" "" "$INSTDIR\${APP_EXECUTABLE_FILENAME},0"
  WriteRegStr SHELL_CONTEXT "${KEY}\shell\open\command" "" '"$INSTDIR\${APP_EXECUTABLE_FILENAME}" -- "%1"'
!macroend

!macro customInstall
  WriteRegStr SHELL_CONTEXT "Software\Classes\${CRA_CLASS}" "" "Estran Web Page"
  WriteRegStr SHELL_CONTEXT "Software\Classes\${CRA_CLASS}\Application" "ApplicationName" "Estran"
  WriteRegStr SHELL_CONTEXT "Software\Classes\${CRA_CLASS}\Application" "ApplicationIcon" "$INSTDIR\${APP_EXECUTABLE_FILENAME},0"
  WriteRegStr SHELL_CONTEXT "Software\Classes\${CRA_CLASS}\Application" "AppUserModelId" "${APP_ID}"
  !insertmacro craOpenCommand "Software\Classes\${CRA_CLASS}"

  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}" "" "Estran"
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\DefaultIcon" "" "$INSTDIR\${APP_EXECUTABLE_FILENAME},0"
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\shell\open\command" "" '"$INSTDIR\${APP_EXECUTABLE_FILENAME}"'
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\Capabilities" "ApplicationName" "Estran"
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\Capabilities" "ApplicationDescription" "A browser with a sidebar instead of a tab strip."
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\Capabilities" "ApplicationIcon" "$INSTDIR\${APP_EXECUTABLE_FILENAME},0"
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\Capabilities\StartMenu" "StartMenuInternet" "Estran"
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\Capabilities\URLAssociations" "http" "${CRA_CLASS}"
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\Capabilities\URLAssociations" "https" "${CRA_CLASS}"
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\Capabilities\FileAssociations" ".htm" "${CRA_CLASS}"
  WriteRegStr SHELL_CONTEXT "${CRA_CLIENT}\Capabilities\FileAssociations" ".html" "${CRA_CLASS}"
  WriteRegStr SHELL_CONTEXT "Software\RegisteredApplications" "Estran" "${CRA_CLIENT}\Capabilities"
  !insertmacro craTellShell
!macroend

!macro customUnInstall
  ; An update removes the old version first: nothing here is for it.
  ${ifNot} ${isUpdated}
    DeleteRegValue SHELL_CONTEXT "Software\RegisteredApplications" "Estran"
    DeleteRegKey SHELL_CONTEXT "${CRA_CLIENT}"
    DeleteRegKey SHELL_CONTEXT "Software\Classes\${CRA_CLASS}"
    !insertmacro craTellShell

    Push $0
    StrCpy $0 $installMode
    SetShellVarContext current ; in an install for everyone, $APPDATA is ProgramData
    ; The updater keeps a copy of the installer (over 100 MB) for the next update.
    RMDir /r "$LOCALAPPDATA\estran-updater"
    RMDir /r "$LOCALAPPDATA\cra-windows-updater" ; its name up to 0.2.2

    ; Your data is yours: kept unless you say otherwise, and always when nobody is asked (/S).
    MessageBox MB_YESNO|MB_ICONQUESTION|MB_DEFBUTTON2 "Also delete your Estran data?$\r$\n$\r$\nYour spaces, tabs, history, Boosts, Easels, extensions and sign-ins. This can't be undone. Choose No to find them again if you reinstall Estran." /SD IDNO IDNO craKeepData
      RMDir /r "$APPDATA\Estran"
    craKeepData:
    ${if} $0 == "all"
      SetShellVarContext all
    ${endif}
    Pop $0
  ${endif}
!macroend
