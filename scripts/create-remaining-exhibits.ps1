# Script to create remaining exhibits 22-100

$exhibits = @(
    @{id="club-penguin"; num=22; title="Club Penguin"; years="2005-2017"; desc="Waddle around and meet new friends in the virtual penguin world"},
    @{id="habbo-hotel"; num=23; title="Habbo Hotel"; years="2000-2020"; desc="Pixel art social network where you furnished rooms and made friends"},
    @{id="second-life"; num=24; title="Second Life"; years="2003-2010s"; desc="The original metaverse where you could be anyone and do anything"},
    @{id="myspace-music"; num=25; title="Myspace Music"; years="2003-2013"; desc="Music player that auto-played on every profile"},
    @{id="limewire"; num=26; title="LimeWire"; years="2000-2010"; desc="P2P file sharing that definitely didn't download viruses"},
    @{id="kazaa"; num=27; title="Kazaa"; years="2001-2012"; desc="Napster's successor for sharing totally legal MP3s"},
    @{id="floppy-disk-ui"; num=28; title="Floppy Disk"; years="1970s-2000s"; desc="1.44 MB of storage that still lives on as the Save icon"},
    @{id="clippy"; num=29; title="Clippy"; years="1997-2007"; desc="It looks like you're writing a letter. Would you like help?"},
    @{id="windows-xp"; num=30; title="Windows XP"; years="2001-2014"; desc="Bliss wallpaper and that iconic startup sound"},
    @{id="blackberry"; num=31; title="BlackBerry"; years="2005-2019"; desc="BBM and physical keyboards ruled the business world"},
    @{id="hotmail"; num=32; title="Hotmail"; years="1996-2013"; desc="Your first email address before it became Outlook"},
    @{id="yahoo-messenger"; num=33; title="Yahoo! Messenger"; years="1998-2018"; desc="Buzz and voice chat before Skype took over"},
    @{id="skype-classic"; num=34; title="Skype Classic"; years="2003-2017"; desc="The green S before Microsoft ruined it"},
    @{id="tumblr-golden"; num=35; title="Tumblr Golden Era"; years="2007-2018"; desc="Reblog culture and fandoms before the NSFW ban"},
    @{id="orkut"; num=36; title="Orkut"; years="2004-2014"; desc="Google's social network that dominated Brazil and India"},
    @{id="hi5"; num=37; title="Hi5"; years="2003-2015"; desc="Social network that was huge in Latin America"},
    @{id="xanga"; num=38; title="Xanga"; years="1999-2013"; desc="Blogging platform for sharing your teen angst"},
    @{id="delicious"; num=39; title="Delicious"; years="2003-2017"; desc="Social bookmarking with tags before Pinterest"},
    @{id="flickr"; num=40; title="Flickr"; years="2004-2013"; desc="Photo sharing before Instagram took over"},
    @{id="photobucket"; num=41; title="Photobucket"; years="2003-2017"; desc="Image hosting until they broke all forum signatures"},
    @{id="megaupload"; num=42; title="Megaupload"; years="2005-2012"; desc="File sharing empire shut down by the FBI"},
    @{id="rapidshare"; num=43; title="RapidShare"; years="2002-2015"; desc="Download files after waiting 60 seconds"},
    @{id="grooveshark"; num=44; title="Grooveshark"; years="2006-2015"; desc="Stream any song free until the lawsuits came"},
    @{id="lastfm"; num=45; title="Last.fm"; years="2002-2015"; desc="Scrobble your music and discover new artists"},
    @{id="pandora"; num=46; title="Pandora"; years="2000-2015"; desc="Music Genome Project personalized radio"},
    @{id="windows-media"; num=47; title="Windows Media Player"; years="1991-2020"; desc="Visualizations and CD ripping for everyone"},
    @{id="itunes-classic"; num=48; title="iTunes Classic"; years="2003-2019"; desc="Buy songs for 99¢ and sync your iPod"},
    @{id="ipod"; num=49; title="iPod Click Wheel"; years="2001-2014"; desc="1000 songs in your pocket with that iconic wheel"},
    @{id="zune"; num=50; title="Zune"; years="2006-2011"; desc="Microsoft's iPod killer that never killed anything"}
)

Write-Host "Creating exhibits 22-50..." -ForegroundColor Green

foreach ($ex in $exhibits) {
    $dir = "dead-internet-museum/public/exhibits/$($ex.id)"
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    
    # Create manifest
    @"
{
  "name": "$($ex.title)",
  "description": "$($ex.desc)",
  "year": "$($ex.years)"
}
"@ | Out-File -FilePath "$dir/manifest.json" -Encoding UTF8

    Write-Host "  Created $($ex.id)" -ForegroundColor Cyan
}

Write-Host "`nExhibits 22-50 structure created!" -ForegroundColor Green
Write-Host "HTML files need to be created next..." -ForegroundColor Yellow
