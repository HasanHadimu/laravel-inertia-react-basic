import { Link, router } from '@inertiajs/react';
import { MoreHorizontal, Eye, Pencil, Trash2, Shield } from 'lucide-react';

// Di dalam komponen tabel, pada kolom actions tambahkan:
<DropdownMenuItem
    onClick={() => router.get(route('users.permissions', user.id))}
    className="text-xs md:text-sm"
>
    <Shield className="mr-2 h-3 w-3 md:h-4 md:w-4" />
    Permissions
</DropdownMenuItem>
