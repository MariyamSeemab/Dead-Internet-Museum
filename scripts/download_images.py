#!/usr/bin/env python3
"""
Automatic Image Downloader for Dead Internet Museum
Downloads all 100 technology images from Unsplash
"""

import urllib.request
import time
import os

# Create images directory if it doesn't exist
os.makedirs("public/images", exist_ok=True)

# All 100 image URLs
images = [
    ("https://source.unsplash.com/800x600/?retro,website,1990s,geocities", "01.jpg"),
    ("https://source.unsplash.com/800x600/?chat,messenger,im,aol", "02.jpg"),
    ("https://source.unsplash.com/800x600/?music,player,audio,winamp", "03.jpg"),
    ("https://source.unsplash.com/800x600/?social,media,profile,myspace", "04.jpg"),
    ("https://source.unsplash.com/800x600/?music,download,mp3,napster", "05.jpg"),
    ("https://source.unsplash.com/800x600/?search,engine,magnifying,askjeeves", "06.jpg"),
    ("https://source.unsplash.com/800x600/?instant,message,chat,msn", "07.jpg"),
    ("https://source.unsplash.com/800x600/?browser,internet,web,explorer", "08.jpg"),
    ("https://source.unsplash.com/800x600/?animation,multimedia,flash,adobe", "09.jpg"),
    ("https://source.unsplash.com/800x600/?modem,telephone,internet,dialup", "10.jpeg"),
    ("https://source.unsplash.com/800x600/?blog,journal,writing,livejournal", "11.jpeg"),
    ("https://source.unsplash.com/800x600/?friends,social,network,friendster", "12.jpeg"),
    ("https://source.unsplash.com/800x600/?compass,navigation,browser,netscape", "13.jpeg"),
    ("https://source.unsplash.com/800x600/?video,streaming,media,realplayer", "14.jpeg"),
    ("https://source.unsplash.com/800x600/?chat,room,text,irc", "15.jpeg"),
    ("https://source.unsplash.com/800x600/?social,network,young,bebo", "16.jpeg"),
    ("https://source.unsplash.com/800x600/?discovery,explore,web,stumble", "17.jpeg"),
    ("https://source.unsplash.com/800x600/?news,aggregator,vote,digg", "18.jpeg"),
    ("https://source.unsplash.com/800x600/?rss,feed,reader,google", "19.jpeg"),
    ("https://source.unsplash.com/800x600/?question,answer,help,yahoo", "20.jpeg"),
    ("https://source.unsplash.com/800x600/?video,short,clips,vine", "21.jpeg"),
    ("https://source.unsplash.com/800x600/?penguin,game,snow,club", "22.jpeg"),
    ("https://source.unsplash.com/800x600/?hotel,room,pixels,habbo", "23.jpeg"),
    ("https://source.unsplash.com/800x600/?virtual,world,avatar,secondlife", "24.jpeg"),
    ("https://source.unsplash.com/800x600/?music,autoplay,player,myspace", "25.jpeg"),
    ("https://source.unsplash.com/800x600/?lime,download,p2p,limewire", "26.jpeg"),
    ("https://source.unsplash.com/800x600/?file,sharing,download,kazaa", "27.jpeg"),
    ("https://source.unsplash.com/800x600/?floppy,disk,storage,35", "28.jpg"),
    ("https://source.unsplash.com/800x600/?paperclip,assistant,office,clippy", "29.jpeg"),
    ("https://source.unsplash.com/800x600/?windows,desktop,bliss,xp", "30.jpeg"),
    ("https://source.unsplash.com/800x600/?blackberry,phone,keyboard,bbm", "31.jpeg"),
    ("https://source.unsplash.com/800x600/?email,inbox,mail,hotmail", "32.jpeg"),
    ("https://source.unsplash.com/800x600/?yahoo,chat,messenger,ym", "33.jpeg"),
    ("https://source.unsplash.com/800x600/?video,call,skype,chat", "34.jpeg"),
    ("https://source.unsplash.com/800x600/?aesthetic,blog,tumblr,dashboard", "35.jpeg"),
    ("https://source.unsplash.com/800x600/?orkut,social,brazil,scrapbook", "36.jpeg"),
    ("https://source.unsplash.com/800x600/?hi5,social,network,profile", "37.jpeg"),
    ("https://source.unsplash.com/800x600/?blog,xanga,diary,online", "38.jpeg"),
    ("https://source.unsplash.com/800x600/?bookmark,tag,link,delicious", "39.jpeg"),
    ("https://source.unsplash.com/800x600/?photo,sharing,flickr,camera", "40.jpeg"),
    ("https://source.unsplash.com/800x600/?image,host,bucket,photobucket", "41.jpeg"),
    ("https://source.unsplash.com/800x600/?cloud,storage,upload,megaupload", "42.jpeg"),
    ("https://source.unsplash.com/800x600/?rapid,download,file,rapidshare", "43.jpeg"),
    ("https://source.unsplash.com/800x600/?music,stream,shark,grooveshark", "44.jpeg"),
    ("https://source.unsplash.com/800x600/?music,scrobble,lastfm,listen", "45.jpeg"),
    ("https://source.unsplash.com/800x600/?radio,music,thumbs,pandora", "46.jpeg"),
    ("https://source.unsplash.com/800x600/?media,player,visualization,windows", "47.jpeg"),
    ("https://source.unsplash.com/800x600/?itunes,music,store,apple", "48.jpeg"),
    ("https://source.unsplash.com/800x600/?ipod,classic,white,clickwheel", "49.jpeg"),
    ("https://source.unsplash.com/800x600/?zune,player,brown,microsoft", "50.jpeg"),
    ("https://source.unsplash.com/800x600/?nokia,phone,symbian,mobile", "51.jpeg"),
    ("https://source.unsplash.com/800x600/?palm,pilot,pda,stylus", "52.jpeg"),
    ("https://source.unsplash.com/800x600/?windows,mobile,phone,pocket", "53.jpeg"),
    ("https://source.unsplash.com/800x600/?mxit,chat,africa,messenger", "54.jpeg"),
    ("https://source.unsplash.com/800x600/?icq,uhoh,flower,chat", "55.jpeg"),
    ("https://source.unsplash.com/800x600/?trillian,multi,chat,protocol", "56.jpeg"),
    ("https://source.unsplash.com/800x600/?pidgin,messenger,im,client", "57.jpeg"),
    ("https://source.unsplash.com/800x600/?miranda,chat,client,im", "58.jpeg"),
    ("https://source.unsplash.com/800x600/?windows,live,blog,spaces", "59.jpeg"),
    ("https://source.unsplash.com/800x600/?wave,collaborate,google,communication", "60.jpeg"),
    ("https://source.unsplash.com/800x600/?buzz,social,google,feed", "61.jpeg"),
    ("https://source.unsplash.com/800x600/?gplus,circles,google,hangouts", "62.jpeg"),
    ("https://source.unsplash.com/800x600/?meerkat,live,stream,app", "63.jpeg"),
    ("https://source.unsplash.com/800x600/?periscope,live,broadcast,twitter", "64.jpeg"),
    ("https://source.unsplash.com/800x600/?snapchat,story,vertical,phone", "65.jpeg"),
    ("https://source.unsplash.com/800x600/?instagram,feed,chronological,photo", "66.jpeg"),
    ("https://source.unsplash.com/800x600/?whale,fail,twitter,error", "67.jpeg"),
    ("https://source.unsplash.com/800x600/?poke,facebook,notification,finger", "68.jpeg"),
    ("https://source.unsplash.com/800x600/?farm,crops,game,farmville", "69.jpeg"),
    ("https://source.unsplash.com/800x600/?zynga,games,facebook,social", "70.jpeg"),
    ("https://source.unsplash.com/800x600/?flash,games,browser,online", "71.jpeg"),
    ("https://source.unsplash.com/800x600/?miniclip,games,web,play", "72.jpeg"),
    ("https://source.unsplash.com/800x600/?newgrounds,animation,portal,flash", "73.jpeg"),
    ("https://source.unsplash.com/800x600/?addicting,games,online,web", "74.jpeg"),
    ("https://source.unsplash.com/800x600/?kongregate,badges,games,achievement", "75.jpeg"),
    ("https://source.unsplash.com/800x600/?armor,games,flash,portal", "76.jpeg"),
    ("https://source.unsplash.com/800x600/?ebaums,memes,funny,videos", "77.jpeg"),
    ("https://source.unsplash.com/800x600/?ytmnd,you,dog,site", "78.jpeg"),
    ("https://source.unsplash.com/800x600/?goon,forum,awful,something", "79.jpeg"),
    ("https://source.unsplash.com/800x600/?anonymous,chan,board,imageboard", "80.jpeg"),
    ("https://source.unsplash.com/800x600/?fark,news,headlines,funny", "81.jpeg"),
    ("https://source.unsplash.com/800x600/?slashdot,tech,nerds,news", "82.jpeg"),
    ("https://source.unsplash.com/800x600/?digg,redesign,fail,v4", "83.jpeg"),
    ("https://source.unsplash.com/800x600/?reddit,old,classic,design", "84.jpeg"),
    ("https://source.unsplash.com/800x600/?stumble,toolbar,browser,extension", "85.jpeg"),
    ("https://source.unsplash.com/800x600/?imgur,image,host,upload", "86.jpeg"),
    ("https://source.unsplash.com/800x600/?9gag,memes,funny,viral", "87.jpeg"),
    ("https://source.unsplash.com/800x600/?lolcat,cheezburger,cat,meme", "88.jpeg"),
    ("https://source.unsplash.com/800x600/?meme,database,internet,know", "89.jpeg"),
    ("https://source.unsplash.com/800x600/?meme,rage,comic,troll", "90.jpeg"),
    ("https://source.unsplash.com/800x600/?cracked,comedy,list,article", "91.jpeg"),
    ("https://source.unsplash.com/800x600/?college,humor,comedy,video", "92.jpeg"),
    ("https://source.unsplash.com/800x600/?funny,die,comedy,vote", "93.jpeg"),
    ("https://source.unsplash.com/800x600/?break,videos,funny,clips", "94.jpeg"),
    ("https://source.unsplash.com/800x600/?metacafe,video,short,viral", "95.jpeg"),
    ("https://source.unsplash.com/800x600/?vimeo,video,hd,creative", "96.jpeg"),
    ("https://source.unsplash.com/800x600/?dailymotion,video,share,watch", "97.jpeg"),
    ("https://source.unsplash.com/800x600/?blip,shows,web,series", "98.jpeg"),
    ("https://source.unsplash.com/800x600/?justin,stream,live,broadcast", "99.jpeg"),
    ("https://source.unsplash.com/800x600/?ustream,broadcast,live,channel", "100.jpeg"),
]

print("🎨 Dead Internet Museum Image Downloader")
print(f"📦 Downloading {len(images)} images...")
print("=" * 50)

success_count = 0
fail_count = 0

for i, (url, filename) in enumerate(images, 1):
    try:
        filepath = os.path.join("public", "images", filename)
        print(f"[{i:3d}/100] Downloading {filename}...", end=" ")
        
        # Download with custom headers to avoid blocking
        req = urllib.request.Request(
            url,
            headers={'User-Agent': 'Mozilla/5.0'}
        )
        
        with urllib.request.urlopen(req) as response:
            with open(filepath, 'wb') as out_file:
                out_file.write(response.read())
        
        print("✓")
        success_count += 1
        
        # Be nice to the API - wait 2 seconds between downloads
        if i < len(images):
            time.sleep(2)
            
    except Exception as e:
        print(f"✗ Error: {e}")
        fail_count += 1

print("=" * 50)
print(f"✅ Success: {success_count}/{len(images)}")
print(f"❌ Failed: {fail_count}/{len(images)}")
print(f"\n📂 Images saved to: public/images/")
print("\n🎉 Done! Refresh your gallery to see the new images!")
