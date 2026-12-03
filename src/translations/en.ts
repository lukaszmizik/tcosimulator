import type { Translations } from './types'

export const en: Translations = {
  ui: {
    language: 'Language',
    selectLanguageTitle: 'Select interface language',
    back: 'Back',
    up: 'Up',
    down: 'Down',
    confirm: 'Confirm',
    close: 'Close',
    reset: 'Reset',
    slotOccupied: 'Slot occupied',
    slot1DragHint: 'Slot 1 – drag card 1 here',
    slot2DragHint: 'Slot 2 – drag card 2 here',
    ignitionOffNoCard: 'Ignition off – card insertion not possible',
    ejectBtn1Title: 'Short press: toggle left symbol. Hold 2 s: eject card 1',
    ejectBtn2Title: 'Short press: toggle right symbol. Hold 2 s: eject card 2',
    expandInfoboxes: 'Expand infoboxes',
    collapseInfoboxes: 'Collapse infoboxes',
    infoPanelIconsLabel: 'Information and warning icons',
    infoPanelLabel: 'Information and warnings',
    nr165Label: 'NR 165 warning',
    printVehicle24hTitle: 'Print vehicle 24h day',
    printVDiagramTitle: 'Print V-diagram',
    printSpeedVehicleTitle: 'Print vehicle – excess speed',
    printTechnicalTitle: 'Print vehicle – technical data',
    driver1: 'Driver 1',
    driver2: 'Driver 2',
    saved: 'saved',
    ferryModeStart: 'ferry mode start',
    ferryModeEnd: 'ferry mode end',
    outModeStart: 'out start',
    outModeEnd: 'out end',
    driverCardsTest: 'Driver cards (test)',
    speedLabel: 'Speed',
    cardZmizik: 'Card Zmizik',
    cardZmizikSlot1: 'Card Zmizik (slot 1)',
    cardZmizikSlot2: 'Card Zmizik (slot 2)',
    cardRoman: 'Card Roman',
    cardRomanSlot1: 'Card Roman (slot 1)',
    cardRomanSlot2: 'Card Roman (slot 2)',
    cannotDecrementTime: 'Time cannot be less than simulated time',
    decrementHours: 'Decrement hours',
    decrementMinutes: 'Decrement minutes',
    applyTimeTitle: 'Apply set time to tachograph display',
    remoteDataDownloadActive: 'Remote data download',
    backgroundRunEnabled: 'Run in background',
    backgroundRunTitle: 'When the window is minimized, catch up time and record the current activity. Unchecked = time pauses.',
    ignitionLabel: 'Ignition',
    stopIgnition: 'Stop ignition',
    drivingCannotStop: 'Cannot turn off vehicle while driving',
    resetTitle: 'Reset activity times, eject cards, set time to current and turn off device (STOP)',
    simulate4h10mTitle: 'Record 4h10m driving with short stops (to memory) and advance time',
    simulate4h10mDisabledNoCardTitle: 'Requires a driver card to be inserted',
    generate4h10mDriving: 'Generate 4h10m driving',
    printoutTitle: 'Tachograph printout',
    vDiagramTitle: 'V-diagram speed',
  },
  infoPanel: {
    standbyModeInfo: 'Device is in Stand-by mode. Turn on ignition with the Start button.\nEverything is under development, please report any bugs to lukas@zmizik.com',
    insertCardToSlot1: 'Before driving, click slot 1 and select a card, or drag a card into the slot.', // 1
    drivingWithoutCard: 'Bring the vehicle to a safe stop before inserting the driver card into slot 1. OK only confirms the message. The event is recorded in the tachograph memory.', // 2
    break415: 'Warning at 4 h 15 min. {remaining} of driving left. {advice} That the warning was shown is visible in VDO data on remote download (it is not a legal VU event).', // 3
    break415Pending: 'Warning at 4 h 15 min. You are approaching the 4 h 30 min driving limit. {advice} That the warning was shown is visible in VDO data on remote download (it is not a legal VU event).',
    break430: 'You have exceeded 4 h 30 min of driving. {advice} That the warning was shown is visible in VDO data on remote download (it is not a legal “security breach” event).', // 4
    break430Reached: 'You have reached 4 h 30 min of driving. {advice} That the warning was shown is visible in VDO data on remote download (it is not a legal “security breach” event).',
    break430Exceeded: 'You have exceeded 4 h 30 min of driving. {advice} That the warning was shown is visible in VDO data on remote download (it is not a legal “security breach” event).',
    breakAdviceFull: 'The recommended break is 45 minutes.',
    breakAdviceSecond: 'The first part of the break, at least 15 minutes, is already recognised. 30 minutes remain.',
    breakAdviceNeutral: 'Take a driving break.',
    durationHour: 'h',
    durationMinute: 'min',
    durationSecond: 's',
    work545: 'Warning 5:45 – continuous working time is nearing six hours. Driving and other work count; availability does not. Under Directive 2002/15/EC, work without a break must not exceed 6 hours. Confirm with OK and plan a break of at least 15 minutes. A shorter rest does not interrupt the work.',
    work600: {
      intro: 'You have worked 6 hours without a break. Confirm the message with OK.',
      caption: 'Which break to take',
      columns: ['Working time', 'Break'],
      rows: [
        ['6 hours without a break', 'at least 15 minutes'],
        ['work over 6 and up to 9 hours', '30 minutes in total'],
        ['work over 9 hours', '45 minutes in total'],
      ],
      sum: 'Work is the sum of driving time (2) and other work (9).',
      note: 'Only a break of at least 15 minutes is included. A shorter rest leaves the stretch of work running. Availability is left out.',
    },
    supplementActivities: 'You must now supplement activities on your card.', // 5
    lastWithdrawal: 'Last card withdrawal was', // 6
    lastRemovalWait: 'The tachograph shows when the card was last withdrawn: {time}. Wait a moment; the question about manual entries appears on its own.',
    lastRemovalPeriod: 'The tachograph shows the start of the period you can fill in: {time}. Wait a moment; the question about manual entries appears on its own.',
    supplementFromWithdrawal: 'What were you doing from the card withdrawal until you inserted it?',
    supplementFromStart: 'What were you doing from {time} until you inserted the card?',
    supplementChoiceHelp: 'YES lets you enter those activities. NO skips manual entry. Choose the answer with the arrows and confirm with OK.',
    manualEditorHint: 'The arrows change the blinking value. OK moves to the next one. If you rested first and worked afterwards, enter each part separately.',
    finalConfirmHint: 'Check the times and symbols in the summary. YES confirms the entry, NO returns you to the editor.',
    endShiftHold: 'After stopping, hold button {button} for about two seconds.',
    withdrawalCountry: 'Ejecting the card from slot {slot}. Check the destination country. The arrows can change it, OK confirms it and ejection continues. Back cancels the ejection.',
    stoppedWork: 'The vehicle is stationary. Driver 1 is set to other work – (9) crossed hammers. Starting a break? Short presses of button 1 select the bed (8) – rest.',
    stoppedRest: 'The vehicle is stationary. Driver 1 is set to rest – (8) bed. The break is already selected, do not press button 1.',
    stoppedAvailability: 'The vehicle is stationary. Driver 1 is set to availability – (7). Starting a break? Short presses of button 1 select the bed (8) – rest.',
    stoppedOther: 'The vehicle is stationary. Driver 1 is set to another activity. Starting a break? Short presses of button 1 select the bed (8) – rest.',
    endCountryFound: 'I found a shift end record at', // 7
    endCountryDuplicateWarning: 'You already entered the destination country{when}. Did you mean the country of departure?',
    nr165Warning: 'You already entered the country of departure{when}. Did you mean the destination country?', // 8
    generateWorkWeekBlocked: 'There is saved data on the card. Therefore random data was not generated. Delete the data from the card using the \'Reset\' button and try again.',
    manualEntryData: 'Inserted data:',
    vehicleCheckBeforeDrivingWarning: 'No other work (9) – the vehicle check – was recorded before departure. Compare the record with the scenario.',
    vehicleCheckBeforeDrivingShort: 'Other work (9) lasting {duration} was recorded before driving. Compare it with the scenario.',
    idleWarningConfirmInfo: 'The device is waiting for confirmation of your selection. If you do not perform any action within 10 minutes, the card will be automatically ejected and the entered data will not be saved.',
    readyToDrivePreDepartureCheck: 'Carry out the vehicle check before departure. On the display, check the (9) crossed-hammers symbol – other work. If you see another activity, change it with short presses of button 1.',
    crewModeInfo: 'A card is in slot 1 and slot 2, and the simulator has met the crew condition it watches: driver 2’s card is in the slot within one hour of the start of driving. It therefore uses a 30-hour floating day and a regular daily rest of 9 hours. Daily rest cannot be taken in a moving vehicle. If driver 1 drives without a card in slot 2, the simulator stops crew mode. Both drivers should end the shift together. The cards alone do not mean the simulator has calculated that the shift length was exceeded.',
    crewModeNotMetInfo: 'A card is inserted in slot 2, but the crew condition watched by the simulator is not met: driver 2’s card was not in the slot in time relative to the start of driving. The simulator therefore keeps a 24-hour floating day. Slot 2 by itself does not mean the drivers exceeded the shift length.',
    crewModeInterruptedWarning: 'Driver 1 is driving and slot 2 has no card. The simulator therefore no longer runs crew mode. This is the card state and the condition the simulator watches. This message does not calculate the shift length and does not by itself mean it was exceeded.',
    duplicateDataWarning: 'Warning: The card already contains saved data. Cannot write data to occupied memory. Clear the data using the Reset button',
    publishDataConsentInfo: 'When using the card for the first time, you will be prompted to give consent for the processing of personal data, including special categories of personal data. You can withdraw your consent at any time through the device menu.',
    ejectionBlockedWarning: 'This is an error! You cannot eject the card while driving. Ejection is only possible after the vehicle has stopped.',
    ejectionBlockedDuringLoading: 'You tried to eject the card while it was being read. The tachograph is currently reading or transferring card data – ejection is not possible (35)(14). Wait until reading finishes, then eject the card. Confirm the warning with OK.',
    insertionWhileDrivingWarning: 'You inserted the driver card only after driving had begun !(14)(2). This is not permitted – insert the card only when stationary. The event (EventFaultType 05) is stored in the tachograph memory and on the card and appears on the events printout. Confirm the warning with OK.',
    excessSpeedWarning: 'Excess speed (39)(39) has been recorded. The vehicle\'s design speed was exceeded. This event is automatically recorded in the tachograph memory!',
    menuComingSoon: 'This menu item is not yet active. Coming soon:)',
    outModeActiveInfo: 'OUT mode has been activated. Driving time (2) is recorded as other work (9) in this mode. Familiarize yourself with the conditions under which this mode can be used.',
  },
  lcdTeach: {
    screenDriveRest: 'Driving and rest overview',
    screenCard: 'Card times',
    screenVdo: 'VDO Counter',
    screenWork: 'Working time counter',
    screenVdo24h: 'VDO24h',
    screenVdoWeek: 'Weekly VDO',
    screenVdoi: 'VDOi',
    driveSinceRestDriver1: 'Driver 1 driving time since the last valid rest.',
    recognizedBreak: 'Break time already recognized.',
    driver2ActivityDuration: 'Driver 2 current activity and the time since it last changed.',
    driveSinceRestSelected: 'Selected driver driving time since the last valid rest.',
    fortnightSum: 'Driving total for the current and previous week.',
    activitySinceChange: 'Time since this activity last changed.',
    currentActivity: 'Current activity.',
    drivingRemaining: 'How much driving time is still left.',
    nextBreakOrRest: 'Length of the next required break or rest.',
    breakOrRestRemaining: 'How much time remains until the break or rest is complete.',
    workCurrent: 'Duration of the activity currently set as work.',
    workSinceRest: 'Working time since the last daily or weekly rest.',
    workBreaks: 'Total of breaks in the current working period.',
    workWeek: 'Working time in the current calendar week.',
    dailyDrivingRemaining: 'How much of the daily driving time remains.',
    weeklyDrivingRemaining: 'How much of the weekly driving time remains.',
    nextDailyRest: 'Length of the next daily rest.',
    nextWeeklyRest: 'Length of the next weekly rest.',
    latestRestStart: 'Time until the latest start of this rest.',
    reducedDailyRestCount: 'How many times the daily rest can still be reduced to 9 hours.',
    extendedDrivingCount: 'How many times daily driving can still be extended to 10 hours.',
    weeklyRestCompensation: 'Remaining compensation for a reduced weekly rest.',
    missingPreviousWeek: 'Previous week data is missing.',
    notCalculated: 'The simulator does not calculate this value yet.',
    cannotDetermine: 'This value cannot be determined right now.',
  },
  clockTeach: {
    important: 'Important:',
    local: {
      title: 'Local time',
      body: 'Local time is the time the tachograph shows to the driver. Set it against UTC in steps of 30 minutes. Use it when the time zone changes and when switching between summer and winter time.',
      note: 'UTC and the activity records already stored stay unchanged.',
    },
    owner: {
      title: 'Company time',
      body: 'Company time is the local time at the carrier’s place of business. The company working-time counter uses it. It may differ from the local time the driver sees on the tachograph.',
      note: 'Changing it does not change UTC or the tachograph’s local time.',
    },
  },
  cardWizard: {
    pleaseWait: 'please wait!', // 9
    lastRemoval: 'last withdrawal', // 10
    decision1m: '{slot}(42)\u00A0entry', // 11 – {slot} = slot number (1/2), (19) = symbol M
    supplement: 'addition?', // 12
    yes: 'yes', // 13
    no: 'no', // 14
    startCountry: 'begin country', // 15
    endCountry: 'end country', // 16
    firstInsertion: 'First insertion', // 17
    regionSpain: 'Spain region', // 18
    idlePlease: 'please', // 19
    input: 'enter', // 20
    itsQuestion: 'ITS data?', // 21
    vdoQuestion: 'VDO data?', // 22
    publish: 'Publish', // 23
    inputSaved: 'entry stored', // 24
    confirmData: 'confirm', // 25
    confirm: 'entry?', // 26
    readyToDrive: 'to drive', // 27
    publishReady: 'ready', // 28
    invalidCardL1: 'card not',
    invalidCardL2: 'valid',
  },
  tachoDisplay: {
    input: 'entry', // 29
    saved: 'stored', // 30
    endCountry: 'end country', // 31
    startCountry: 'begin country', // 32
    printUtcLine1: 'printout in',
    printUtc: 'UTC time', // 33
    printStartedLine1: 'printout',
    printStarted: 'started ...', // 34
    utcMark: 'UTC',
    saveConfirmLine1: 'entry stored',
    saveConfirmLine2: '',
    countryQuestionMarker: '',
    expiryLine1: 'expires in',
    expiryLine2: 'days',
    languagePrompt1: 'select',
    languagePrompt2: 'language?',
    languageTitle: 'language',
    languageName: 'english',
    mainMenuPrompt1: 'call main menu?',
    mainMenuPrompt2: '',
    cardWarning: '\u00A0card!', // 35 (non-breaking space before text)
    excessSpeed: 'overspeed',
    ejectionBlockedL1: 'ejection not',
    ejectionBlockedL2: 'possible xx',
    insertionWhileDrivingL1: 'insertion while',
    insertionWhileDrivingL2: 'driving',
  },
  actionLog: {
    header: 'Action log', // 36
    empty: 'Actions will appear here when you press buttons. Check the box for correct responses.', // 37
    saveLog: 'Save log', // 38
    saveLogTitle: 'Saves to TXT file only entries you did not confirm as correct (problematic behaviour)', // 39
    actionCorrect: 'Action was correct (checked)', // 40
    actionConfirmTitle: 'Check if the response was correct', // 41
    noUnconfirmed: 'No unconfirmed entries – all actions were marked as correct.', // 42
    logTitle: '=== Unconfirmed actions log (problematic behaviour) ===', // 43
    totalUnconfirmed: 'Total unconfirmed:', // 44
  },
  workWeek: {
    sharedWeek: 'Shared week',
    drivingWeek: 'Driving week for slot {slot}',
    manualWeek: 'Manual entry week',
    manualSlotWeek: 'Manual entry week for slot {slot}',
    historicalSlotWeek: 'Week with historical slot {slot} data',
    emptyWeek: 'Empty week',
    dayNames: [
      'Sunday',    // 45
      'Monday',    // 46
      'Tuesday',   // 47
      'Wednesday', // 48
      'Thursday',  // 49
      'Friday',    // 50
      'Saturday',  // 51
    ],
    activityLabels: {
      REST: 'rest', // 52
      WORK: 'work', // 53
      AVAILABILITY: 'availability', // 54
      UNKNOWN: 'unknown activity', // 55
      START_COUNTRY: 'start country', // 56
      END_COUNTRY: 'end country', // 57
    },
    activityTypes: {
      řízení: 'driving', // 58
      práce: 'work', // 59
      pohotovost: 'availability', // 60
      odpočinek: 'rest', // 61
      'odpočinek>24h': 'rest 24h–45h', // 62
      'odpočinek>45h': 'rest ≥45h', // 63
      neznámá: 'unknown', // 64
    },
    lastWithdrawal: 'Last withdrawal', // 65
    manualEntries: 'Manual entries', // 66
    places: 'Places', // 67
    loadUnload: 'load/unload', // 68
    none: 'none', // 69
    close: 'Close', // 70
    resetLoadUnload: 'Reset load/unload', // 71
    noData: 'No data to display', // 72
    weekGraphTitle: 'Work week graph', // 73
    prevWeek: 'Previous week', // 74
    nextWeek: 'Next week', // 75
    card1: 'Card 1', // 76
    card2: 'Card 2', // 77
    manualEntryLabel: 'manual entry', // 78
    resetLoadUnloadTitle: 'Reset load/unload', // 79
    warningsPanelTitle: 'Events and faults',
    eventKind: 'Event',
    faultKind: 'Fault',
    recordEnd: 'End',
    recordDuration: 'Duration',
    recordActive: 'ongoing',
    recordUnknown: 'unknown',
    workShiftDuration: 'Work shift duration',
    workShiftRest: 'Rest',
    recordedLocationsTitle: 'Recorded locations',
    manualRecordsTitle: 'Manual entries',
    tachographRecordsTitle: 'Tachograph records',
    lastWithdrawalLabel: 'Last withdrawal:',
    manualDataLabel: 'Manually entered data:',
    shiftMarkerLabel: '(shift marker)',
    loadUnloadSection: 'Load/unload:',
    ferryTrainSection: 'Ferry/train mode:',
    outModeSection: 'OUT mode:',
    activation: 'activation',
    deactivation: 'deactivation',
    outModeStartMark: 'out start',
    outModeEndMark: 'out end',
    legendRest45h: '≥ 45h',
    legendRest24h: '24h - 44h 59m',
    shiftSumLabel: 'Sum of activities in current shift:',
    shiftSumRestPlaceholder: '----',
    shiftLengthLabel: 'Length of current shift:',
    faultDrivingWithoutCard: 'Driving without card',
    faultInsertionWhileDriving: 'Card insertion while driving',
    faultDrivingWithoutValidCard: 'Driving without valid card',
    faultExcessSpeed: '(39)(39) Excess speed',
    faultBreakWarning415: 'Driving time warning 4:15 (VDO)',
    faultBreakWarning430: 'Driving time warning 4:30 (VDO)',
    recordedLocationTypes: {
      gps_3h: 'automatic detection every 3h',
      start_country: 'start country',
      end_country: 'end country',
      end_country_card: 'end country (card withdrawal)',
      load: 'loading',
      unload: 'unloading',
      load_unload: 'loading/unloading',
      border_crossing: 'border crossing',
    },
    openDay: 'Open day {date}',
    backToWeek: '← Back to week',
  },
  cardPanel: {
    title: 'Driver cards',
    tab: 'CARD',
    openCard: 'Open card {slot} menu',
    close: 'Close card menu',
    startIgnition: 'Press START to switch on the ignition first.',
    chooseForSlot: 'Choose a card for slot {slot}',
    insertIntoSlot: 'Insert card into slot {slot}',
    insertedInSlot: 'Inserted in slot {slot}',
    insertCard: 'Insert card',
    slot: 'Slot {slot}',
    remove: 'Remove card',
    dataTitle: 'Card data',
    missingNumber: 'The card file does not contain a card number.',
    alreadyLoaded: 'This card is already loaded.',
    parseFailed: 'The file could not be loaded as a driver card.',
    readFailed: 'The file could not be read.',
    missingWithdrawal: 'The start of manual entry cannot be determined. The file has no last vehicle use time (vehicle_last_use).',
    futureWithdrawal: 'Manual entry would start after the simulation time. Adjust the simulation time first.',
    alreadyInserted: 'This card is already in the other slot.',
  },
  vehicleSettings: {
    title: 'Company and vehicle',
    companyName: 'Company name',
    companyAddress: 'Address',
    companyId: 'Company registration number',
    registration: 'Vehicle registration number',
    registrationNation: 'Country of registration',
    load: 'Default load type',
    unspecified: 'Unspecified',
    passengers: 'Passengers',
    goods: 'Goods',
    save: 'Save details',
    saved: 'Details saved.',
    saveFailed: 'The details could not be saved.',
  },
  controls: {
    simulationMode: 'Simulation mode',
    speedTarget: 'Target speed',
    speedTargetShort: 'Target',
    decreaseSpeed: 'Decrease speed by 5 km/h',
    increaseSpeed: 'Increase speed by 5 km/h',
    dataScenariosSettings: 'Data, scenarios and settings',
    generateWorkWeek: 'Generate work week', // 80
    generateWorkWeekTitle: 'Generate 5–6 work shifts with driving, work and breaks into memory and Zmizik card', // 81
    generateWorkWeekDisabledTitle: 'Cannot generate work week in crew mode',
    generateWorkWeekDisabledIgnitionTitle: 'Generate work week is only available in standby mode (ignition off)',
    openFromFile: 'Open data from file', // 82
    openFromFileTitle: 'Select TXT file with work week data and display graph', // 83
    saveDataToFile: 'Save data to file', // 84
    saveDataToFileTitle: 'Save card 1 contents to TXT file', // 85
    showCardData: 'Show card data', // 86
    showCardDataTitle: 'Display graph with current simulator data', // 87
    loadCardFromDdd: 'Load from DDD file',
    loadCardFromDddTitle: 'Load a driver card file and show its history in a separate preview',
    loadVirtualCard: 'Load virtual card',
    simulationControlsTitle: 'Simulation controls',
    ignitionOn: 'On',
    ignitionOff: 'Off',
    simulationTime: 'Times',
    localTime: 'Local time',
    utcTime: 'UTC',
    timePending: 'Adjusting',
    applyTime: 'Set time',
    incrementHours: 'Add one hour',
    incrementMinutes: 'Add one minute',
    hourUnit: 'h',
    minuteUnit: 'min',
    practiceScenarios: 'Practice scenarios',
    dataAndRecords: 'Data and records',
  },
  printOverlay: {
    printPdf: 'Print / PDF',
    driverActivitiesTitle: 'Driver activities',
    vehicleEventsTitle: 'Vehicle events and faults',
    driverEventsTitle: 'Driver card events and faults',
    driverCard24hTitle: '24h driver card printout',
    driver1Title: 'Printout driver 1', // 88
    basicInfo: 'Basic info', // 89
    name: 'Name:', // 90
    cardNumber: 'Card number:', // 91
    manualEntries: 'Manual entries', // 92
    places: 'Places', // 93
    none: 'none', // 94
    close: 'Close', // 95
  },
  menu: {
    items: {
      M_PRINT_D1: { line1: 'printout', line2: '(14)(18) driver 1' },
      M_PRINT_D2: { line1: 'printout', line2: '(14)(18) driver 2' },
      M_PRINT_VEHICLE: { line1: 'printout', line2: '(24)(18) vehicle' },
      M_INPUT_D1: { line1: 'entry', line2: '(19) driver 1' },
      M_INPUT_D2: { line1: 'entry', line2: '(19) driver 2' },
      M_INPUT_VEHICLE: { line1: 'entry', line2: '(24)(19) vehicle' },
      M_DISPLAY_D1: { line1: 'display', line2: '(14)(20) driver 1' },
      M_DISPLAY_D2: { line1: 'display', line2: '(14)(20) driver 2' },
      M_DISPLAY_VEHICLE: { line1: 'display', line2: '(24)(20) vehicle' },
      M_DISPLAY_CONTROL: { line1: 'display', line2: 'Control' },
      M_TOLL: { line1: 'menu', line2: '(32) tolling' },
      PD1_24H: { line2: '24h(14)(18) day' },
      PD1_EVENT: { line2: '(27)(34)(14)(18) event' },
      PD1_ACT: { line2: '(44)(14)(18) activities' },
      PD2_24H: { line2: '24h(14)(18) day' },
      PD2_EVENT: { line2: '(27)(34)(14)(18) event' },
      PD2_ACT: { line2: '(44)(14)(18) activities' },
      PV_24H: { line2: '24h(24)(18) day' },
      PV_EVENT: { line2: '(27)(34)(24)(18) event' },
      PV_SPEED: { line2: '(39)(39)(18) overspeed' },
      PV_TECH: { line2: '(5)(17)(18) techn. data' },
      PV_CARDS: { line2: '(6)(14)(17)(18) cards' },
      PV_V_DIAGRAM: { line2: '(44)v(18) v-diagram' },
      PV_STATUS: { line2: '(44)D(18) status D1/D2' },
      PV_V_PROF: { line2: '%v(18) v-profiles' },
      PV_N_PROF: { line2: '%n(18) n-profiles' },
      ID1_START: { line2: '(37)(36) begin country' },
      ID1_END: { line2: '(41)(37) end country' },
      ID1_SETTINGS: { line2: '?(19) settings' },
      ID1_ITS: { line1: '?(19) publish', line2: 'ITS data' },
      ID1_VDO: { line1: '?(19) publish', line2: 'VDO data' },
      ID2_ITS: { line1: '?(19) publish', line2: 'ITS data' },
      ID2_VDO: { line1: '?(19) publish', line2: 'VDO data' },
      CONSENT_YES: { line2: 'yes' },
      CONSENT_NO: { line2: 'no' },
      ID1_BT: { line2: '(1) Bluetooth' },
      ID1_MISC: { line2: 'miscellaneous' },
      ID2_START: { line2: '(37)(36) begin country' },
      ID2_END: { line2: '(41)(37) end country' },
      ID2_SETTINGS: { line2: '?(19) settings' },
      ID2_BT: { line2: '(1) Bluetooth' },
      ID2_MISC: { line2: 'miscellaneous' },
      IV_OUT_S: { line2: 'OUT(59) begin' },
      IV_OUT_E: { line2: '(59)OUT end' },
      IV_FERRY_S: { line2: '(49)(59) begin' },
      IV_FERRY_E: { line2: '(59)(49) end' },
      IV_LOAD_UNLOAD_ROOT: { line2: '(54) load/unload' },
      IV_LOCAL: { line2: '(37)(17) local time' },
      IV_OWNER: { line2: '(3)(17) company time' },
      IV_LIC: { line2: '(21) licence code' },
      IV_LANG: { line2: 'centr. language' },
      IV_CONN: { line2: '(1)(24) in-vehiclepairing' },
      IV_BT_MGMT: { line1: '(1) Bluetooth', line2: 'manage devices' },
      IV_BT_CONF: { line1: '(1) Bluetooth', line2: 'configuration' },
      LU_BOTH: { line2: '(54) load/unload' },
      LU_LOAD: { line2: '(52) load' },
      LU_UNLOAD: { line2: '(53) unload' },
      DD1_24H: { line2: '24h(14)(20) day' },
      DD1_EVENT: { line2: '(27)(34)(14)(20) event' },
      DD2_24H: { line2: '24h(14)(20) day' },
      DD2_EVENT: { line2: '(27)(34)(14)(20) event' },
      DV_24H: { line2: '24h(24)(20) day' },
      DV_EVENT: { line2: '(27)(34)(24)(20) event' },
      DV_SPEED: { line2: '(39)(39)(20) overspeed' },
      DV_TECH: { line2: '(5)(17)(20) techn. data' },
      DV_CARDS: { line2: '(6)(14)(17)(20) cards' },
      DV_OWNER: { line2: '(3)(14) company' },
      DV_WEIGHT: { line2: '(24)(33) weight' },
      DV_VER: { line2: '(47)(6) DTCO version' },
      DC_SENSOR: { line2: '(23) Sensor serial number' },
    },
    headers: {
      SUB_PRINT_D1: '(14)(18) driver 1',
      SUB_PRINT_D2: '(14)(18) driver 2',
      SUB_PRINT_VEHICLE: '(24)(18) vehicle',
      SUB_INPUT_D1: '(19) driver 1',
      D1_ITS_CONSENT: 'ITS data?',
      D1_VDO_CONSENT: 'VDO data?',
      D2_ITS_CONSENT: 'ITS data?',
      D2_VDO_CONSENT: 'VDO data?',
      SUB_INPUT_D1_SETTINGS: '?(19) settings',
      SUB_INPUT_D2: '(19) driver 2',
      SUB_INPUT_D2_SETTINGS: '?(19) settings',
      SUB_INPUT_VEHICLE: '(24)(19) vehicle',
      SUB_LOAD_UNLOAD: '(54) load/unload',
      SUB_DISPLAY_D1: '(14)(20) driver 1',
      SUB_DISPLAY_D2: '(14)(20) driver 2',
      SUB_DISPLAY_VEHICLE: '(24)(20) vehicle',
      SUB_DISPLAY_CONTROL: 'Control',
    },
  },
  manualEntry: {
    startCountry: 'start country', // 96
    endCountry: 'end country', // 97
    segment: '1 segment', // 98
    segments: 'segments', // 99
    stamp: '1 stamp', // 100
    stamps: 'stamps', // 101
    fullManualRecord: 'full manual record', // 102
    load: 'load', // 103
    unload: 'unload', // 104
    loadUnload: 'load/unload', // 105
  },
  actions: {
    stiskOk: 'Press OK', // 106
    stiskZpet: 'Press Back', // 107
    stiskNahoru: 'Press Up', // 108
    stiskDolu: 'Press Down', // 109
    vstupDoMenu: 'enter menu', // 110
    navratNaProvozni: 'return to operating screen', // 111
    navratVMenu: 'return in menu', // 112
    vstupDoPodmenu: 'enter submenu:', // 113
    vyberDataProTisk: 'select date for print:', // 114
    tiskRidic1: 'print driver 1:', // 115
    tiskVDiagram: 'print V-diagram', // 116
    tiskVozidlo: 'print vehicle:', // 116b
    otevreniZadaniStart: 'open start country entry', // 117
    otevreniZadaniEnd: 'open end country entry', // 118
    ulozenaZeme: 'saved', // 119
    potvrzeniVarovani: 'warning confirmation', // 120
    potvrzeniJizdyBezKarty: 'driving without card warning confirmation', // 121
    potvrzeniJizdyBezPlatneKarty: 'driving without valid card warning confirmation', // 122
    potvrzeniVarovaniZapalovani: 'ignition warning confirmation', // 123
    potvrzeniVarovaniPrestavky: 'break warning confirmation', // 124
    zavreniTisku: 'close print', // 125
    zruseniVarovani: 'cancel warning', // 126
    navratVPrivodciTiskem: 'return in print wizard', // 127
    zruseniVyhozuKarty: 'card withdrawal cancelled', // 128
    navratZeZadaniZeme: 'return from country entry', // 129
    navratZPotvrzeniNakladky: 'return from load/unload confirmation', // 130
    opusteniVdoPrehledu: 'leave VDO overview', // 131
    podrzeniTlacitka: 'Button hold', // 132
    vysunutiKartyZeSachty: 'card ejection from slot', // 133
    stiskTlacitkaPrepnuti: 'Button press - symbol toggle', // 134
    vlozeniKarty: 'Card insertion', // 135
  },
  branding: {
    appName: 'Tacho Simulator',
    subtitle: 'Unofficial training simulator for digital tachographs',
    footerDisclaimer:
      'Unofficial training simulator. Not a product of, nor software approved or supported by, AUMOVIO Germany GmbH (VDO).',
    legalLink: 'Legal notice',
    legalText:
      'This application is an independent training aid for practicing operation of the DTCO 4.1/4.1b tachograph. It is not affiliated with or certified by the manufacturer. VDO and DTCO are designations of their respective owners, used to identify the simulated device. The simulator does not replace a real tachograph, the original manual, or legal regulations.',
  },
  knowledgeBase: {
    title: 'Knowledge base',
    pictograms: 'Pictograms',
    messages: 'Display messages',
    close: 'Close',
    search: 'Search the knowledge base',
    empty: 'No matches.',
    action: 'What to do',
    source: 'DTCO 4.1–4.1b · Czech manual, edition 4',
  },
}
