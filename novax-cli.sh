#!/bin/bash

# NOVAX Remote CLI - Curl-based Interface
# Verwende dieses Script um NOVAX über curl zu bedienen wie das Terminal-Interface

API_URL="${1:-http://localhost:3333}"
SESSION_ID=""

# Farben
RED='\033[0;31m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# NOVAX ASCII Art
show_logo() {
    echo -e "${CYAN}"
    cat << "EOF"
███▄    █  ▒█████   ██▒   █▓ ▄▄▄      ▒██   ██▒
 ██ ▀█   █ ▒██▒  ██▒▓██░   █▒▒████▄    ▒▒ █ █ ▒░
▓██  ▀█ ██▒▒██░  ██▒ ▓██  █▒░▒██  ▀█▄  ░░  █   ░
▓██▒  ▐▌██▒▒██   ██░  ▒██ █░░░██▄▄▄▄██  ░ █ █ ▒ 
▒██░   ▓██░░ ████▓▒░   ▒▀█░   ▓█   ▓██▒▒██▒ ▒██▒
░ ▒░   ▒ ▒ ░ ▒░▒░▒░    ░ ▐░   ▒▒   ▓▒█░▒▒ ░ ░▓ ░
░ ░░   ░ ▒░  ░ ░ ░ ▒       ░░    ░   ▒    ░    ░  
   ░   ░ ░ ░ ░ ░ ▒       ░░    ░   ▒    ░    ░  
         ░     ░ ░        ░        ░  ░ ░    ░  
EOF
    echo -e "${NC}"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo -e "${GREEN}  Welcome to NOVAX - Remote CLI Interface"
    echo -e "  Connected to: ${YELLOW}$API_URL${NC}${GREEN}"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
}

# Menu anzeigen
show_menu() {
    echo -e "${YELLOW}What would you like to do?${NC}"
    echo "  1) 💭 Chat with Nyxion"
    echo "  2) 📝 Create New File"
    echo "  3) ✏️  Edit File"
    echo "  4) 📖 Read File"
    echo "  5) 📚 Documentation"
    echo "  6) ❌ Exit"
    echo ""
    read -p "Choose an option (1-6): " choice
}

# Chat Funktion
chat_mode() {
    echo -e "${CYAN}Chat Mode - Ask Nyxion anything!${NC}"
    echo "Type 'back' to return to menu"
    echo ""
    
    while true; do
        read -p "You: " message
        
        if [ "$message" == "back" ]; then
            break
        fi
        
        if [ -z "$message" ]; then
            continue
        fi
        
        echo -e "${YELLOW}Processing...${NC}"
        
        response=$(curl -s -X POST "$API_URL/api/session" \
            -H "Content-Type: application/json" \
            -d "{\"message\":\"$message\"}" | grep -o '"response":"[^"]*"' | sed 's/"response":"//' | sed 's/"$//')
        
        SESSION_ID=$(curl -s -X POST "$API_URL/api/session" \
            -H "Content-Type: application/json" \
            -d "{\"message\":\"$message\"}" | grep -o '"sessionId":"[^"]*"' | sed 's/"sessionId":"//' | sed 's/"$//')
        
        echo -e "${GREEN}Nyxion: $response${NC}"
        echo ""
    done
}

# Datei erstellen
create_file_mode() {
    read -p "Filename: " filename
    
    if [ -z "$filename" ]; then
        echo -e "${RED}Filename required!${NC}"
        return
    fi
    
    echo "Enter content (Ctrl+D when done):"
    content=$(cat)
    
    echo -e "${YELLOW}Creating file...${NC}"
    
    response=$(curl -s -X POST "$API_URL/api/session" \
        -H "Content-Type: application/json" \
        -d "{\"command\":\"create\",\"filename\":\"$filename\",\"content\":$(echo "$content" | jq -Rs .)}")
    
    message=$(echo "$response" | grep -o '"message":"[^"]*"' | sed 's/"message":"//' | sed 's/"$//')
    
    echo -e "${GREEN}$message${NC}"
    echo ""
}

# Datei bearbeiten
edit_file_mode() {
    read -p "Filename to edit: " filename
    
    if [ -z "$filename" ]; then
        echo -e "${RED}Filename required!${NC}"
        return
    fi
    
    echo "Enter new content (Ctrl+D when done):"
    content=$(cat)
    
    echo -e "${YELLOW}Updating file...${NC}"
    
    response=$(curl -s -X POST "$API_URL/api/session" \
        -H "Content-Type: application/json" \
        -d "{\"command\":\"edit\",\"filename\":\"$filename\",\"content\":$(echo "$content" | jq -Rs .)}")
    
    message=$(echo "$response" | grep -o '"message":"[^"]*"' | sed 's/"message":"//' | sed 's/"$//')
    
    echo -e "${GREEN}$message${NC}"
    echo ""
}

# Datei lesen
read_file_mode() {
    read -p "Filename to read: " filename
    
    if [ -z "$filename" ]; then
        echo -e "${RED}Filename required!${NC}"
        return
    fi
    
    echo -e "${YELLOW}Reading file...${NC}"
    
    response=$(curl -s -X POST "$API_URL/api/session" \
        -H "Content-Type: application/json" \
        -d "{\"command\":\"read\",\"filename\":\"$filename\"}")
    
    content=$(echo "$response" | grep -o '"content":"[^"]*' | sed 's/"content":"//')
    
    echo -e "${CYAN}"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "📄 $filename"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo -e "$content"
    echo ""
    echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""
}

# Dokumentation
show_docs() {
    echo -e "${CYAN}📚 NOVAX Documentation${NC}"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo -e "${GREEN}Commands:${NC}"
    echo "  create [file]  - Create new file"
    echo "  edit [file]    - Edit file"
    echo "  read [file]    - Read file"
    echo "  [question]     - Ask Nyxion"
    echo ""
    echo -e "${GREEN}Curl Examples:${NC}"
    echo ""
    echo "  Chat:"
    echo "  curl -X POST $API_URL/api/session \\"
    echo "    -H 'Content-Type: application/json' \\"
    echo '    -d '"'"'{"message":"Your question"}'"'"''
    echo ""
    echo "  Create file:"
    echo "  curl -X POST $API_URL/api/session \\"
    echo "    -H 'Content-Type: application/json' \\"
    echo '    -d '"'"'{"command":"create","filename":"test.js","content":"console.log(1)"}'"'"''
    echo ""
    echo "  Read file:"
    echo "  curl -X POST $API_URL/api/session \\"
    echo "    -H 'Content-Type: application/json' \\"
    echo '    -d '"'"'{"command":"read","filename":"test.js"}'"'"''
    echo ""
    read -p "Press Enter to continue..."
    echo ""
}

# Main Loop
main() {
    show_logo
    
    # Test connection
    echo -e "${YELLOW}Testing connection...${NC}"
    if ! curl -s "$API_URL/health" > /dev/null; then
        echo -e "${RED}Cannot connect to $API_URL${NC}"
        exit 1
    fi
    echo -e "${GREEN}Connected!${NC}"
    echo ""
    
    while true; do
        show_menu
        
        case $choice in
            1) chat_mode ;;
            2) create_file_mode ;;
            3) edit_file_mode ;;
            4) read_file_mode ;;
            5) show_docs ;;
            6) 
                echo -e "${YELLOW}Goodbye! 👋${NC}"
                exit 0
                ;;
            *)
                echo -e "${RED}Invalid option${NC}"
                ;;
        esac
    done
}

# Start
main
