<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Member;

class MemberController extends Controller
{
    // GET all members
    public function index()
    {
        $members = Member::all();

        return response()->json([
            'success' => true,
            'data' => $members
        ]);
    }

    // CREATE member
    public function store(Request $request)
    {
        $member = Member::create($request->all());

        return response()->json([
            'success' => true,
            'data' => $member,
            'message' => 'Member created successfully'
        ]);
    }

    public function update(Request $request, $id)
{
    $member = Member::find($id);

    if (!$member) {
        return response()->json([
            'success' => false,
            'message' => 'Member not found'
        ]);
    }

    $member->update($request->all());

    return response()->json([
        'success' => true,
        'data' => $member,
        'message' => 'Member updated successfully'
    ]);
}

public function destroy($id)
{
    $member = Member::find($id);

    if (!$member) {
        return response()->json([
            'success' => false,
            'message' => 'Member not found'
        ]);
    }

    $member->delete();

    return response()->json([
        'success' => true,
        'message' => 'Member deleted successfully'
    ]);
}
}