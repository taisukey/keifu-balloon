set -e
cd ~/whisper-balloon-work
rm -f turn_en_*.aiff turn_en_*.wav
say -v 'Samantha (English (US))' -r 190 -o turn_en_01.aiff 'Good morning. Let us begin by going over the shipping schedule for next week.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_01.aiff turn_en_01.wav
say -v 'Reed (English (US))' -r 180 -o turn_en_02.aiff 'Good morning.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_02.aiff turn_en_02.wav
say -v 'Flo (English (US))' -r 200 -o turn_en_03.aiff 'Ready when you are.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_03.aiff turn_en_03.wav
say -v 'Samantha (English (US))' -r 190 -o turn_en_04.aiff 'First, Novak, could you bring us up to date on the inventory?'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_04.aiff turn_en_04.wav
say -v 'Reed (English (US))' -r 180 -o turn_en_05.aiff 'Of course. We had three hundred and twenty pistons in stock at the end of last week, and this week we shipped one hundred and eighty of them, so one hundred and forty are left. The crankshafts are due in next Monday, and the quantity is two hundred, I am told. If the delivery slips, we will have to move the assembly line schedule back by a day.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_05.aiff turn_en_05.wav
say -v 'Flo (English (US))' -r 200 -o turn_en_06.aiff 'Understood.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_06.aiff turn_en_06.wav
say -v 'Samantha (English (US))' -r 190 -o turn_en_07.aiff 'Thank you. Next, the inspection.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_07.aiff turn_en_07.wav
say -v 'Flo (English (US))' -r 200 -o turn_en_08.aiff 'On the inspection, the client contact person wrote to us on Friday.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_08.aiff turn_en_08.wav
say -v 'Samantha (English (US))' -r 190 -o turn_en_09.aiff 'Was there any problem?'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_09.aiff turn_en_09.wav
say -v 'Flo (English (US))' -r 200 -o turn_en_10.aiff 'No, they only asked us to change the format of the documents slightly.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_10.aiff turn_en_10.wav
say -v 'Reed (English (US))' -r 180 -o turn_en_11.aiff 'Got it. I will fix the form on my side.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_11.aiff turn_en_11.wav
say -v 'Samantha (English (US))' -r 190 -o turn_en_12.aiff 'That is everything for today. Let us meet again on Wednesday at ten in the morning.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_12.aiff turn_en_12.wav
say -v 'Reed (English (US))' -r 180 -o turn_en_13.aiff 'Sounds good. Thank you.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_13.aiff turn_en_13.wav
say -v 'Flo (English (US))' -r 200 -o turn_en_14.aiff 'Thanks, everyone.'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_en_14.aiff turn_en_14.wav
for f in turn_en_*.wav; do echo -n "$f "; afinfo "$f" | grep "estimated duration"; done
