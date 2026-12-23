set -e
cd ~/whisper-balloon-work
rm -f turn_*.aiff turn_*.wav
say -v 'Kyoko' -r 190 -o turn_01.aiff 'おはようございます。では、来週の出荷スケジュールの確認を始めます。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_01.aiff turn_01.wav
say -v 'Reed (Japanese (Japan))' -r 180 -o turn_02.aiff 'おはようございます。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_02.aiff turn_02.wav
say -v 'Flo (Japanese (Japan))' -r 200 -o turn_03.aiff 'お願いします。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_03.aiff turn_03.wav
say -v 'Kyoko' -r 190 -o turn_04.aiff 'まず、鈴木さんから在庫の状況を教えてください。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_04.aiff turn_04.wav
say -v 'Reed (Japanese (Japan))' -r 180 -o turn_05.aiff 'はい。ピストンの在庫は先週の時点で三百二十個ありましたが、今週の出荷で百八十個を使いましたので、残りは百四十個です。クランクシャフトは来週の月曜日に入荷予定で、数量は二百本と聞いています。もし入荷が遅れる場合は、組み立てラインの日程を一日ずらす必要があります。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_05.aiff turn_05.wav
say -v 'Flo (Japanese (Japan))' -r 200 -o turn_06.aiff '了解です。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_06.aiff turn_06.wav
say -v 'Kyoko' -r 190 -o turn_07.aiff 'ありがとうございます。次に、検査の件です。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_07.aiff turn_07.wav
say -v 'Flo (Japanese (Japan))' -r 200 -o turn_08.aiff '検査については、先方の担当者から金曜日に連絡がありました。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_08.aiff turn_08.wav
say -v 'Kyoko' -r 190 -o turn_09.aiff '何か問題がありましたか。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_09.aiff turn_09.wav
say -v 'Flo (Japanese (Japan))' -r 200 -o turn_10.aiff 'いえ、書類の形式を少し変えてほしいという依頼でした。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_10.aiff turn_10.wav
say -v 'Reed (Japanese (Japan))' -r 180 -o turn_11.aiff '承知しました。様式は私の方で直しておきます。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_11.aiff turn_11.wav
say -v 'Kyoko' -r 190 -o turn_12.aiff 'では、今日の確認は以上です。次回は水曜日の午前十時に集まりましょう。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_12.aiff turn_12.wav
say -v 'Reed (Japanese (Japan))' -r 180 -o turn_13.aiff 'はい、よろしくお願いします。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_13.aiff turn_13.wav
say -v 'Flo (Japanese (Japan))' -r 200 -o turn_14.aiff 'お疲れさまでした。'
afconvert -f WAVE -d LEI16@16000 -c 1 turn_14.aiff turn_14.wav
for f in turn_*.wav; do echo -n "$f "; afinfo "$f" | grep "estimated duration"; done
